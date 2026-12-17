import test from 'node:test';
import assert from 'node:assert/strict';
import { transformGuideMedia } from '../src/utils/rehypeGuideMedia.mjs';

test('responsive images preserve alt text and reserve their intrinsic size', () => {
	const image = { type: 'element', tagName: 'img', properties: { src: '/wilds/build.webp', alt: 'Skill totals' }, children: [] };
	const tree = { children: [image] };
	transformGuideMedia(tree, { '/wilds/build.webp': { kind: 'image', width: 1600, height: 900, src: '/small.webp', variants: [{ src: '/small.webp', width: 768 }, { src: '/large.webp', width: 1600 }] } });
	assert.equal(image.properties.alt, 'Skill totals');
	assert.equal(image.properties.loading, 'lazy');
	assert.equal(image.properties.decoding, 'async');
	assert.equal(image.properties.width, 1600);
	assert.equal(image.properties.height, 900);
	assert.equal(image.properties.srcSet, '/small.webp 768w, /large.webp 1600w');
});

test('animations become accessible on-demand videos without autoplay or an eager original', () => {
	const tree = { children: [{ type: 'element', tagName: 'p', children: [{ type: 'element', tagName: 'img', properties: { src: '/combo.webp', alt: 'Backhop timing' } }] }] };
	transformGuideMedia(tree, { '/combo.webp': { kind: 'video', width: 800, height: 450, poster: '/poster.webp', src: '/combo.mp4' } });
	const video = tree.children[0].children[0];
	assert.equal(video.tagName, 'video');
	assert.equal(video.properties.preload, 'none');
	assert.equal(video.properties.controls, true);
	assert.equal(video.properties.autoplay, undefined);
	assert.equal(video.properties['aria-label'], 'Backhop timing');
	assert.equal(video.children[0].properties.src, '/combo.mp4');
	assert.equal(JSON.stringify(tree).includes('"src":"/combo.webp"'), false);
});

test('external and unknown images remain unchanged', () => {
	const tree = { children: [{ type: 'element', tagName: 'img', properties: { src: 'https://example.com/a.webp', alt: 'Example' } }] };
	const before = structuredClone(tree);
	transformGuideMedia(tree, {});
	assert.deepEqual(tree, before);
});
