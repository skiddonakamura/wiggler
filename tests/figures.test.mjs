import assert from 'node:assert/strict';
import test from 'node:test';
import rehypeFigureCaptions from '../src/utils/rehypeFigureCaptions.mjs';

const text = (value) => ({ type: 'text', value });
const element = (tagName, children = [], properties = {}) => ({ type: 'element', tagName, properties, children });
const root = (...children) => ({ type: 'root', children });
const picture = () => element('p', [element('img', [], { src: '/guide.webp', alt: 'Attack sequence' })]);
const transform = rehypeFigureCaptions();

test('adjacent image captions become semantic figures without losing formatted content', () => {
	const image = picture();
	const caption = element('p', [element('em', [text('Fig. 1: Attack sequence')])]);
	const after = element('p', [text('Continue the guide.')]);
	const tree = root(image, text('\n'), caption, text('\n'), after);
	transform(tree);
	const figure = tree.children[0];
	assert.equal(figure.tagName, 'figure');
	assert.deepEqual(figure.properties.className, ['media-figure']);
	assert.deepEqual(figure.children[0], image);
	assert.equal(figure.children[2].tagName, 'figcaption');
	assert.deepEqual(figure.children[2].children, caption.children);
	assert.deepEqual(tree.children.slice(1), [text('\n'), after]);
});

test('combined image and caption paragraphs preserve the following prose', () => {
	const image = picture().children[0];
	const tree = root(element('p', [image, text('\nFig. 2: A combo\nKeep this explanation.'), element('strong', [text(' Important.')])]));
	transform(tree);
	assert.equal(tree.children[0].tagName, 'figure');
	assert.deepEqual(tree.children[0].children[2].children, [text('Fig. 2: A combo')]);
	assert.deepEqual(tree.children[2].children, [text('Keep this explanation.'), element('strong', [text(' Important.')])]);
});

test('captioned tables retain a separate horizontal scroll container', () => {
	const table = element('table', [element('tbody', [element('tr', [element('td', [text('Damage')])])])]);
	const tree = root(table, element('p', [text('Figure 3: Damage values')]));
	transform(tree);
	const wrapper = tree.children[0].children[0];
	assert.equal(wrapper.tagName, 'div');
	assert.deepEqual(wrapper.properties.className, ['media-figure__table-scroll']);
	assert.deepEqual(wrapper.children, [table]);
});

test('MDX video embeds and raw HTML captions retain their content', () => {
	const video = { type: 'mdxJsxFlowElement', name: 'YouTube', attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: 'clip-id' }], children: [] };
	const tree = root(video, text('\n'), { type: 'raw', value: '<p><em>Fig. 4: Timing</em></p>' });
	transform(tree);
	assert.equal(tree.children[0].tagName, 'figure');
	assert.deepEqual(tree.children[0].children[0], video);
	assert.deepEqual(tree.children[0].children[2].children, [{ type: 'raw', value: '<em>Fig. 4: Timing</em>' }]);
});

test('ordinary paragraphs and non-adjacent figure references are left unchanged', () => {
	const tree = root(
		picture(), element('p', [text('An explanation before the caption.')]),
		element('p', [text('Fig. 5: This refers to another figure.')]),
		picture(), element('p', [text('Figure out the correct timing.')]),
	);
	const original = structuredClone(tree);
	transform(tree);
	assert.deepEqual(tree, original);
});

test('repeated transformation does not nest figures or discard their captions', () => {
	const tree = root(picture(), element('p', [text('Fig. 6: Final state')]));
	transform(tree);
	const once = structuredClone(tree);
	transform(tree);
	assert.deepEqual(tree, once);
});
