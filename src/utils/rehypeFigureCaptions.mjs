const figureCaptionPattern = /^(?:fig(?:ure)?\.?\s*\d|\d+(?:\.\d+)+(?:\.?[a-z])?\s*(?:[-—:]|\.\s))/i;
const embeddedMediaNames = /^(?:youtube|vimeo|video|iframe|liteyoutube|lite-youtube)$/i;

function textContent(node) {
	if (!node) return '';
	if (typeof node.value === 'string') {
		return node.type === 'raw' ? node.value.replace(/<[^>]*>/g, '') : node.value;
	}
	return Array.isArray(node.children) ? node.children.map(textContent).join('') : '';
}

function isWhitespace(node) {
	return node?.type === 'text' && node.value.trim() === '';
}

function containsOnlyImage(node) {
	if (isWhitespace(node)) return true;
	if (node?.type !== 'element') return false;
	if (node.tagName === 'img') return true;
	return node.tagName === 'a' && node.children?.length > 0 && node.children.every(containsOnlyImage);
}

function isMedia(node) {
	if (node?.type === 'mdxJsxFlowElement') {
		return embeddedMediaNames.test(node.name ?? '');
	}

	if (node?.type !== 'element') return false;
	if (['table', 'video', 'iframe', 'lite-youtube'].includes(node.tagName)) return true;
	return node.tagName === 'p' && node.children?.length > 0 && node.children.every(containsOnlyImage);
}

function captionFrom(node) {
	if (node?.type === 'element' && node.tagName === 'p' && figureCaptionPattern.test(textContent(node).trim())) {
		return {
			type: 'element',
			tagName: 'figcaption',
			properties: {},
			children: node.children,
			position: node.position,
		};
	}

	if (node?.type === 'raw' && figureCaptionPattern.test(textContent(node).trim())) {
		const paragraph = node.value.match(/^\s*<p(?:\s[^>]*)?>([\s\S]*)<\/p>\s*$/i);
		if (!paragraph) return null;
		return {
			type: 'element',
			tagName: 'figcaption',
			properties: {},
			children: [{ type: 'raw', value: paragraph[1] }],
			position: node.position,
		};
	}

	return null;
}

function figureFor(media, caption, position) {
	const renderedMedia = media?.type === 'element' && media.tagName === 'table'
		? {
			type: 'element',
			tagName: 'div',
			properties: { className: ['media-figure__table-scroll'] },
			children: [media],
		}
		: media;
	return {
		type: 'element',
		tagName: 'figure',
		properties: { className: ['media-figure'] },
		children: [renderedMedia, { type: 'text', value: '\n' }, caption],
		position,
	};
}

function trimLeadingWhitespace(children) {
	const trimmed = children.slice();
	while (trimmed[0]?.type === 'text') {
		trimmed[0] = { ...trimmed[0], value: trimmed[0].value.trimStart() };
		if (trimmed[0].value) break;
		trimmed.shift();
	}
	return trimmed;
}

function splitFirstLine(children) {
	const line = [];
	const rest = [];
	let foundEnd = false;

	for (const child of children) {
		if (foundEnd) {
			rest.push(child);
			continue;
		}

		if (child.type === 'element' && child.tagName === 'br') {
			foundEnd = true;
			continue;
		}

		if (child.type === 'text') {
			const lineBreak = child.value.search(/\r?\n/);
			if (lineBreak >= 0) {
				if (lineBreak > 0) line.push({ ...child, value: child.value.slice(0, lineBreak) });
				const remainder = child.value.slice(lineBreak).replace(/^\r?\n/, '');
				if (remainder) rest.push({ ...child, value: remainder });
				foundEnd = true;
				continue;
			}
		}

		line.push(child);
	}

	return { line, rest: trimLeadingWhitespace(rest) };
}

function splitCombinedFigure(paragraph) {
	if (paragraph?.type !== 'element' || paragraph.tagName !== 'p') return null;

	for (let boundary = 1; boundary < paragraph.children.length; boundary += 1) {
		const mediaChildren = paragraph.children.slice(0, boundary);
		if (!mediaChildren.every(containsOnlyImage)) break;

		const tail = trimLeadingWhitespace(paragraph.children.slice(boundary));
		const { line, rest } = splitFirstLine(tail);
		if (!figureCaptionPattern.test(textContent({ children: line }).trim())) continue;

		const media = { ...paragraph, children: mediaChildren.filter((child) => !isWhitespace(child)) };
		const caption = {
			type: 'element',
			tagName: 'figcaption',
			properties: {},
			children: line,
		};
		const figure = figureFor(media, caption, paragraph.position);
		const remainder = rest.length > 0 ? { ...paragraph, children: rest } : null;
		return { figure, remainder };
	}

	return null;
}

function wrapFigures(parent) {
	if (!Array.isArray(parent.children)) return;

	for (let index = 0; index < parent.children.length; index += 1) {
		const combined = splitCombinedFigure(parent.children[index]);
		if (!combined) continue;
		const replacement = combined.remainder
			? [combined.figure, { type: 'text', value: '\n' }, combined.remainder]
			: [combined.figure];
		parent.children.splice(index, 1, ...replacement);
		index += replacement.length - 1;
	}

	for (const child of parent.children) wrapFigures(child);

	for (let index = 0; index < parent.children.length; index += 1) {
		const caption = captionFrom(parent.children[index]);
		if (!caption) continue;

		let mediaIndex = index - 1;
		while (mediaIndex >= 0 && isWhitespace(parent.children[mediaIndex])) mediaIndex -= 1;
		if (mediaIndex < 0 || !isMedia(parent.children[mediaIndex])) continue;

		const media = parent.children[mediaIndex];
		const position = media.position && parent.children[index].position
			? { start: media.position.start, end: parent.children[index].position.end }
			: undefined;
		parent.children.splice(
			mediaIndex,
			index - mediaIndex + 1,
			figureFor(media, caption, position),
		);
		index = mediaIndex;
	}
}

/**
 * Turn a Fig./Figure caption immediately following an image, table, or video
 * embed into semantic figure markup. Other paragraphs beginning with "Fig"
 * remain untouched unless they are adjacent to supported media.
 */
export default function rehypeFigureCaptions() {
	return wrapFigures;
}
