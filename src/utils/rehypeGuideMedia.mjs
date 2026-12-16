import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const manifestUrl = new URL('../../.cache/guide-media.json', import.meta.url);

// Astro caches rendered Markdown by content and configuration. Include media
// changes in that configuration so unchanged guides receive the new asset URLs.
export function guideMediaCacheKey() {
	return createHash('sha256').update(readFileSync(manifestUrl)).digest('hex');
}

const sizes = '(min-width: 72rem) 48rem, (min-width: 50rem) calc(100vw - 21rem), calc(100vw - 2rem)';

/** Enhance public-path Markdown images without changing author-owned source text. */
export function transformGuideMedia(tree, images) {
	function visit(parent) {
		if (!Array.isArray(parent.children)) return;
		parent.children = parent.children.flatMap((node) => {
			if (node.type === 'element' && node.tagName === 'img') {
				const props = node.properties ?? {};
				const asset = images[props.src];
				if (asset?.kind === 'video') {
					return [{ type: 'element', tagName: 'video', properties: {
						className: ['guide-video'], controls: true, preload: 'none', playsInline: true,
						width: asset.width, height: asset.height, poster: asset.poster,
						'aria-label': String(props.alt || 'Gameplay demonstration'),
					}, children: [
						{ type: 'element', tagName: 'source', properties: { src: asset.src, type: 'video/mp4' }, children: [] },
						{ type: 'element', tagName: 'a', properties: { href: asset.src }, children: [{ type: 'text', value: `Watch ${props.alt || 'gameplay demonstration'}` }] },
					] }];
				}
				if (asset?.kind === 'image') {
					node.properties = { ...props, src: asset.src, width: asset.width, height: asset.height,
						loading: props.loading ?? 'lazy', decoding: 'async',
						srcSet: asset.variants.map((variant) => `${variant.src} ${variant.width}w`).join(', '), sizes,
						'data-original-src': props.src };
				}
			}
			visit(node);
			return [node];
		});
	}
	visit(tree);
	return tree;
}

export default function rehypeGuideMedia() {
	let images;
	try {
		images = JSON.parse(readFileSync(manifestUrl, 'utf8')).images;
	} catch {
		throw new Error('Guide media has not been prepared. Run npm run media before starting Astro.');
	}
	return (tree) => transformGuideMedia(tree, images);
}
