import { readdirSync, readFileSync } from 'node:fs';

const text = value => ({ type: 'text', value });
const element = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
const tags = (node, name) => node.children.filter(child => child.tagName === name);

// Use only explicit editorial matches. Never infer a note from a move name or value.
// Pass the line index as processor options so archive edits invalidate Astro's Markdown cache.
export function loadMvNotes() {
	const directory = new URL('../content/docs/wilds/patches/', import.meta.url);
	const versions = [];
	const notes = Object.fromEntries(readdirSync(directory).filter(file => /^1-\d{3}\.md$/.test(file)).map(file => {
		const series = file.slice(2, 5);
		return [series, loadSeries(readFileSync(new URL(file, directory), 'utf8'), versions)];
	}));
	return { notes, versions };
}

function loadSeries(source, versions) {
	const lines = new Map();
	for (const post of source.split(/^## Ver\. /m).slice(1)) {
		const version = post.split('\n')[0];
		versions.push(version);
		const archive = post.match(/\[Capcom update notes\]\(([^)]+)\)/)?.[1];
		const japanese = post.match(/\[Capcom in Japanese\]\(([^)]+)\)/)?.[1];
		const steam = post.match(/\[Capcom on Steam\]\(([^)]+)\)/)?.[1];
		for (const [, id, sourceType, quote, comment] of post.matchAll(/^- <span id="(mv-[\w-]+)"(?: data-source="(steam|ja-jp)")?>([^<]+)<\/span>(.*)$/gm)) {
			const [href, attribution] = sourceType === 'steam' ? [steam, 'Capcom on Steam']
				: sourceType === 'ja-jp' ? [japanese, 'Capcom in Japanese'] : [archive, 'Capcom'];
			if (!href || lines.has(id)) throw new Error(`Missing source or duplicate MV anchor: ${version} #${id}`);
			lines.set(id, { version, quote, comment, href, attribution });
		}
	}
	return Object.fromEntries(lines);
}

function expand(cell, sources) {
	cell.children = cell.children.flatMap(node => {
		if (node.type === 'text') {
			// Multiple references have separate blocks. Keep any unlinked qualifications.
			const label = node.value.replace(/^[ ·/]+|[ ·/]+$/g, '');
			return label ? [element('span', { className: ['mv-status'] }, [text(label)])] : [];
		}
		const match = node.properties?.href?.match(/^\/wilds\/patches\/1-(\d{3})\/#(mv-[\w-]+)$/);
		if (!match) return [node];
		const [, series, id] = match;
		const line = sources[series]?.[id];
		if (!line) throw new Error(`Missing MV note: ${node.properties.href}`);
		const label = node.children[0].value;
		if (!label.startsWith(`1.${series}`)) throw new Error(`MV version mismatch: ${label}`);
		node.children = [text(label.replace(`1.${series}`, `Ver. ${line.version}`))];
		return [element('div', { className: ['mv-note'] }, [
			node, text(' · '),
			element('a', { href: line.href }, [text(line.attribution)]),
			element('q', { cite: line.href }, [text(line.quote)]),
			...(line.comment ? [element('small', {}, [text(line.comment.trim())])] : []),
		])];
	});
}

// An announcement can describe a move without dating an individual record.
// Include changes with no quote, and compare across blank sheet columns.
function snapshotGaps(headers, cells, first, versions) {
	const gaps = [];
	let previous;
	for (let i = first; i < cells.length - 1; i++) {
		const value = cells[i].children.at(-1)?.value;
		if (!value || value === '—') continue;
		const end = headers[i];
		if (previous && previous.value !== value) {
			const start = previous.version;
			// Fixed-width 1.xxx.yy.zz IDs sort lexically by build number, not
			// platform release date. Treat each series as its .00.00 boundary.
			const between = versions.some(v => v > start + '.00.00' && v < end + '.00.00');
			if (between || start === 'Release' || start === '1.001' || previous.index + 1 < i) {
				gaps.push(start + ' → ' + end);
			}
		}
		previous = { index: i, version: end, value };
	}
	return gaps;
}

export default function rehypeMvNotes({ sources }) {
	return tree => {
		for (const table of tags(tree, 'table')) {
			const head = tags(table, 'thead')[0];
			if (!head) continue;
			const headers = tags(tags(head, 'tr')[0], 'th').map(th => th.children[0]?.value);
			if (headers[0] !== 'Attack' || headers.at(-1) !== 'Capcom') continue;
			table.properties.className = ['mv-history'];
			const raw = headers[1] === 'Group · RSID';
			const firstValue = raw ? 2 : 1;
			const count = headers.length - firstValue - 1;
			table.properties.style = `--mv-count: ${count}; --mv-mobile: ${count <= 5 ? count : Math.ceil(count / 2)}`;
			for (const row of tags(tags(table, 'tbody')[0], 'tr')) {
				const cells = tags(row, 'td');
				for (const [i, cell] of cells.entries()) {
					cell.properties.dataLabel = headers[i];
					if (i >= firstValue && i < headers.length - 1) {
						cell.properties.className = ['mv-value'];
						cell.children.unshift(element('span', { ariaHidden: 'true' }, [text(headers[i])]));
					}
				}
				expand(cells.at(-1), sources.notes);
				const gaps = snapshotGaps(headers, cells, firstValue, sources.versions);
				if (gaps.length) cells.at(-1).children.push(element('small', { className: ['mv-gap'] }, [
					text('Snapshot gap · ' + gaps.join(' · ')),
				]));
			}
		}
	};
}
