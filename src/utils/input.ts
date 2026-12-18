// The same grammar describes physical buttons in a binding and actions in a guide.
// A group always has at least two children. Its separator is presentation only.
type Group = 'chord' | 'alternative' | 'sequence';
type Separator = { chord: ' + ' | '+'; alternative: ' OR ' | ' or ' | ' / '; sequence: ' → ' | ' > ' };
type Children<T> = [Input<T>, Input<T>, ...Input<T>[]];

export type Input<T> =
	| { kind: 'key'; key: T }
	| { [K in Group]: { kind: K; children: Children<T>; separator: Separator[K] } }[Group]
	| { kind: 'hold'; input: Input<T>; style: 'prefix' | 'suffix' | 'hold' | 'held' }
	| { kind: 'context'; input: Input<T>; before: string; after: string };

export function inputs<T>() {
	return {
		key: (key: T): Input<T> => ({ kind: 'key', key }),
		chord: (...children: Children<T>): Input<T> => ({ kind: 'chord', children, separator: ' + ' }),
		compact: (...children: Children<T>): Input<T> => ({ kind: 'chord', children, separator: '+' }),
		either: (...children: Children<T>): Input<T> => ({ kind: 'alternative', children, separator: ' or ' }),
		slash: (...children: Children<T>): Input<T> => ({ kind: 'alternative', children, separator: ' / ' }),
		sequence: (...children: Children<T>): Input<T> => ({ kind: 'sequence', children, separator: ' → ' }),
		chain: (...children: Children<T>): Input<T> => ({ kind: 'sequence', children, separator: ' > ' }),
		hold: (input: Input<T>, style: 'prefix' | 'suffix' | 'hold' | 'held' = 'prefix'): Input<T> =>
			({ kind: 'hold', input, style }),
		context: (input: Input<T>, before: string, after = ''): Input<T> =>
			({ kind: 'context', input, before, after }),
	};
}

// Keep labels and punctuation separate all the way to the DOM. In particular,
// "Mouse wheel up / down" can be one physical gesture, even with punctuation.
export function parts<T>(node: Input<T>): (T | string)[] {
	switch (node.kind) {
		case 'key': return [node.key];
		case 'context': return [node.before, ...parts(node.input), node.after];
		case 'hold': return node.style === 'prefix'
			? ['Hold ', ...parts(node.input)]
			: [...parts(node.input), node.style === 'suffix' ? ' (Hold)' : ' (' + node.style + ')'];
		default: return node.children.flatMap((child, index) =>
			index ? [node.separator, ...parts(child)] : parts(child));
	}
}
