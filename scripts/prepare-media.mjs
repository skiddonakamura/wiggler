import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import sharp from 'sharp';
import ffmpeg from 'ffmpeg-static';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'public/_guide-media');
const manifestPath = path.join(root, '.cache/guide-media.json');
// Bump when encoding settings change; filenames then invalidate CDN/browser caches.
const recipe = 'guide-media-v1-webp86-h264crf23';
const widths = [480, 768, 1280, 1920];

async function walk(directory) {
	const entries = await readdir(directory, { withFileTypes: true });
	return (await Promise.all(entries.map((entry) => entry.isDirectory()
		? walk(path.join(directory, entry.name)) : path.join(directory, entry.name)))).flat();
}

function run(command, args) {
	return new Promise((resolve, reject) => {
		const child = spawn(command, args, { stdio: ['ignore', 'ignore', 'pipe'] });
		let stderr = '';
		child.stderr.on('data', (chunk) => { stderr = (stderr + chunk).slice(-8000); });
		child.on('error', reject);
		child.on('close', (code) => code === 0 ? resolve() : reject(new Error(stderr)));
	});
}

async function animation(input, metadata, basename) {
	if (!ffmpeg) throw new Error('FFmpeg is unavailable on this platform. Install the supported ffmpeg-static binary.');
	const width = metadata.width;
	const height = metadata.pageHeight;
	const frames = metadata.pages;
	const delays = Array.from({ length: frames }, (_, i) => Math.max(metadata.delay?.[i] ?? 100, 10));
	const duration = delays.reduce((a, b) => a + b, 0) / 1000;
	const poster = `${basename}-poster.webp`;
	const video = `${basename}.mp4`;
	await sharp(input, { page: 0 }).webp({ quality: 80 }).toFile(path.join(output, poster));
	const temporary = await mkdtemp(path.join(tmpdir(), 'wiggler-video-'));
	try {
		// Decode once. PPM + concat preserves each source frame and its millisecond timing.
		const pixels = await sharp(input, { animated: true, limitInputPixels: false })
			.removeAlpha().toColourspace('srgb').raw().toBuffer();
		const frameBytes = width * height * 3;
		const header = Buffer.from(`P6\n${width} ${height}\n255\n`);
		let concat = 'ffconcat version 1.0\n';
		for (let i = 0; i < frames; i++) {
			const filename = `${i}.ppm`;
			await writeFile(path.join(temporary, filename), Buffer.concat([header, pixels.subarray(i * frameBytes, (i + 1) * frameBytes)]));
			concat += `file '${filename}'\noption framerate 1000\nduration ${delays[i] / 1000}\n`;
		}
		concat += `file '${frames - 1}.ppm'\noption framerate 1000\n`;
		await writeFile(path.join(temporary, 'frames.txt'), concat);
		await run(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0',
			'-i', path.join(temporary, 'frames.txt'), '-an', '-fps_mode', 'vfr',
			'-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2', '-c:v', 'libx264', '-preset', 'medium',
			'-crf', '23', '-pix_fmt', 'yuv420p', '-video_track_timescale', '1000',
			'-t', String(duration), '-movflags', '+faststart', path.join(output, video)]);
	} finally {
		await rm(temporary, { recursive: true, force: true });
	}
	return { kind: 'video', width, height, frames, duration,
		src: `/_guide-media/${video}`, poster: `/_guide-media/${poster}`,
		bytes: (await stat(path.join(output, video))).size,
		posterBytes: (await stat(path.join(output, poster))).size,
		files: [video, poster] };
}

async function still(input, metadata, basename, originalUrl, originalBytes) {
	const width = metadata.width;
	const height = metadata.height;
	const sizes = [...widths.filter((value) => value < width), width];
	const variants = [];
	const files = [];
	for (const size of sizes) {
		const filename = `${basename}-${size}.webp`;
		const buffer = await sharp(input).rotate().resize({ width: size, withoutEnlargement: true })
			.webp({ quality: 86, effort: 5 }).toBuffer();
		// Keep the original at its native size if re-encoding would increase bytes.
		if (size === width && buffer.length >= originalBytes) {
			variants.push({ width: size, src: originalUrl, bytes: originalBytes });
		} else {
			await writeFile(path.join(output, filename), buffer);
			files.push(filename);
			variants.push({ width: size, src: `/_guide-media/${filename}`, bytes: buffer.length });
		}
	}
	const preferred = variants.find((variant) => variant.width >= Math.min(width, 1280)) ?? variants.at(-1);
	return { kind: 'image', width, height, src: preferred.src, bytes: preferred.bytes, variants, files };
}

await mkdir(output, { recursive: true });
await mkdir(path.dirname(manifestPath), { recursive: true });
let previous = {};
try { previous = JSON.parse(await readFile(manifestPath, 'utf8')).images ?? {}; } catch {}

const content = (await walk(path.join(root, 'src/content/docs'))).filter((file) => /\.mdx?$/.test(file));
const references = new Set();
for (const file of content) {
	const source = await readFile(file, 'utf8');
	for (const match of source.matchAll(/\/(?:wilds|rise|world)\/[^\s"'<>()[\]]+\.(?:webp|png|jpe?g|gif)/gi)) references.add(match[0]);
}

const images = {};
let generated = 0;
for (const url of [...references].sort()) {
	const filename = path.resolve(root, 'public', `.${decodeURIComponent(url)}`);
	if (!filename.startsWith(path.join(root, 'public') + path.sep)) throw new Error(`Invalid media path: ${url}`);
	const input = await readFile(filename);
	const hash = createHash('sha256').update(recipe).update(input).digest('hex').slice(0, 16);
	const cached = previous[url];
	if (cached?.hash === hash && (await Promise.all(cached.files.map((file) => stat(path.join(output, file)).then(() => true, () => false)))).every(Boolean)) {
		images[url] = cached;
		continue;
	}
	const metadata = await sharp(input, { animated: true, limitInputPixels: false }).metadata();
	const basename = `${path.basename(filename, path.extname(filename))}-${hash}`;
	const asset = (metadata.pages ?? 1) > 1
		? await animation(input, metadata, basename)
		: await still(input, metadata, basename, url, input.length);
	images[url] = { hash, originalBytes: input.length, ...asset };
	generated++;
	// Save incremental progress so interrupted video conversions can resume.
	await writeFile(manifestPath, JSON.stringify({ recipe, images: { ...previous, ...images } }));
	if (asset.kind === 'video') console.log(`Video: ${path.basename(filename)} ${(input.length / 1e6).toFixed(1)} MB → ${(asset.bytes / 1e6).toFixed(2)} MB`);
}
await writeFile(manifestPath, JSON.stringify({ recipe, images }, null, 2) + '\n');
const usedFiles = new Set(Object.values(images).flatMap((item) => item.files));
for (const filename of await readdir(output)) if (!usedFiles.has(filename)) await rm(path.join(output, filename));
const videos = Object.values(images).filter((item) => item.kind === 'video');
console.log(`Media ready: ${Object.keys(images).length} sources, ${videos.length} on-demand videos, ${generated} regenerated.`);
