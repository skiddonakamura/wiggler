import { withBasePath } from './paths.ts';

const urlAttributes = new Set(['href', 'src', 'poster']);

function prefixSrcSet(value, base) {
	let result = '';
	let position = 0;
	while (position < value.length) {
		// A URL token can contain commas (notably data URLs); descriptors cannot.
		const separator = value.slice(position).match(/^[\s,]*/)[0];
		result += separator;
		position += separator.length;
		const token = value.slice(position).match(/^\S*/)[0];
		if (!token) break;
		const url = token.replace(/,+$/, '');
		result += withBasePath(url, base) + token.slice(url.length);
		position += token.length;
		if (url.length !== token.length) continue;
		const descriptors = value.slice(position).match(/^[^,]*(?:,|$)/)[0];
		result += descriptors;
		position += descriptors.length;
	}
	return result;
}

/** Keep authored content root-relative while deploying under the Pages subpath. */
export default function rehypeBasePath({ base = '/' } = {}) {
	return function transform(node) {
		if (node.type === 'element') {
			for (const attribute of urlAttributes) {
				if (typeof node.properties?.[attribute] === 'string') {
					node.properties[attribute] = withBasePath(node.properties[attribute], base);
				}
			}
			if (typeof node.properties?.srcSet === 'string') {
				node.properties.srcSet = prefixSrcSet(node.properties.srcSet, base);
			}
		}

		if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
			for (const attribute of node.attributes ?? []) {
				if (urlAttributes.has(attribute.name) && typeof attribute.value === 'string') {
					attribute.value = withBasePath(attribute.value, base);
				}
				if (['srcset', 'srcSet'].includes(attribute.name) && typeof attribute.value === 'string') {
					attribute.value = prefixSrcSet(attribute.value, base);
				}
			}
		}

		for (const child of node.children ?? []) transform(child);
	};
}
