import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import katex from 'katex';
import 'katex/contrib/mhchem';
// Exercise Astro's actual SVG dependency, including its CSS selector parser.
import { optimize } from 'svgo';

test('math wrappers resolve the patched KaTeX used by site styles', async () => {
  const rootRequire = createRequire(import.meta.url);
  const expected = rootRequire.resolve('katex/package.json');
  for (const name of ['rehype-katex', 'micromark-extension-math']) {
    const wrapperRequire = createRequire(import.meta.resolve(name));
    assert.equal(wrapperRequire.resolve('katex/package.json'), expected);
  }
  assert.equal(JSON.parse(await readFile(expected, 'utf8')).version, '0.18.10');
});

test('patched math dependencies render inline, block, and chemistry notation', async () => {
  const renderer = await createMarkdownProcessor({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] });
  const { code } = await renderer.render(String.raw`Damage: $x^2 + \frac{1}{2}$

$$
\sum_{i=1}^{3}i=6
$$`);
  assert.match(code, /katex-mathml/);
  assert.match(code, /katex-display/);
  assert.doesNotMatch(code, /katex-error/);
  assert.match(katex.renderToString(String.raw`\ce{H2O -> H+ + OH-}`, { throwOnError: true }), /katex-mathml/);
});

test('KaTeX does not inherit a trusted rendering option from a prototype', () => {
  const result = katex.renderToString(String.raw`\href{javascript:alert(1)}{link}`, Object.create({ trust: true }));
  assert.doesNotMatch(result, /href=["']javascript:/i);
});

test('patched CSS selector parser remains compatible with SVG style optimization', () => {
  const result = optimize('<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><style>.target{fill:red} [data-kind="primary"]{stroke:blue}</style><rect class="target" data-kind="primary" width="10" height="10"/></svg>');
  assert.match(result.data, /fill:red/);
  assert.match(result.data, /stroke:(?:#00f|blue)/);
  assert.doesNotMatch(result.data, /<style/);
  assert.match(result.data, /(?:<path|<rect)/);
});
