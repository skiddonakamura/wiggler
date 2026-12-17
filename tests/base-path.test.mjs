import assert from 'node:assert/strict';
import test from 'node:test';
import { withBasePath, stripBasePath } from '../src/utils/paths.ts';
import rehypeBasePath from '../src/utils/rehypeBasePath.mjs';

test('site URLs use the Pages subpath once and preserve external links', () => {
	for (const base of ['/wiggler', '/wiggler/']) {
		assert.equal(withBasePath('/wilds/?tab=guide#builds', base), '/wiggler/wilds/?tab=guide#builds');
		assert.equal(withBasePath('/wiggler/wilds/', base), '/wiggler/wilds/');
		assert.equal(stripBasePath('/wiggler/wilds/', base), '/wilds/');
		assert.equal(stripBasePath('/wigglerish/wilds/', base), '/wigglerish/wilds/');
		for (const url of ['https://example.com/a', '//example.com/a', '#builds', 'relative.webp']) {
			assert.equal(withBasePath(url, base), url);
		}
	}
	assert.equal(withBasePath('/wilds/', '/'), '/wilds/');
});

test('Markdown media and literal MDX links work under the Pages subpath', () => {
	const image = { type: 'element', tagName: 'img', properties: {
		src: '/_guide-media/image.webp',
		srcSet: '/_guide-media/small.webp 480w, /_guide-media/large.webp 1280w, https://example.com/image.webp 1920w',
	}, children: [] };
	const link = { type: 'mdxJsxFlowElement', name: 'a', attributes: [
		{ type: 'mdxJsxAttribute', name: 'href', value: '/wilds/' },
	], children: [] };
	const video = { type: 'element', tagName: 'video', properties: { poster: '/_guide-media/poster.webp' }, children: [
		{ type: 'element', tagName: 'source', properties: { src: '/_guide-media/clip.mp4' }, children: [] },
	] };
	const tree = { type: 'root', children: [image, link, video] };
	const transform = rehypeBasePath({ base: '/wiggler/' });
	transform(tree);
	assert.equal(image.properties.src, '/wiggler/_guide-media/image.webp');
	assert.equal(image.properties.srcSet, '/wiggler/_guide-media/small.webp 480w, /wiggler/_guide-media/large.webp 1280w, https://example.com/image.webp 1920w');
	assert.equal(link.attributes[0].value, '/wiggler/wilds/');
	assert.equal(video.properties.poster, '/wiggler/_guide-media/poster.webp');
	assert.equal(video.children[0].properties.src, '/wiggler/_guide-media/clip.mp4');
	const once = structuredClone(tree);
	transform(tree);
	assert.deepEqual(tree, once);
});

test('srcset preserves data URLs and prefixes candidates after whitespace', () => {
	const node = { type: 'element', tagName: 'img', properties: {
		srcSet: '  /small.webp 480w, data:image/jpeg;base64,/9j/abc 768w,/large.webp 1280w',
	}, children: [] };
	rehypeBasePath({ base: '/wiggler/' })(node);
	assert.equal(node.properties.srcSet, '  /wiggler/small.webp 480w, data:image/jpeg;base64,/9j/abc 768w,/wiggler/large.webp 1280w');
});
