import { getControlMapping } from './controlsMapping.ts';
import { getGameControlMapping, bindingFor } from './gameControls.ts';
import { isControlScheme, type ControlScheme } from './controlSchemes.ts';
import { parts } from './input.ts';
import { withBasePath } from './paths.ts';

export interface ControlDisplayInput {
	control?: string;
	game?: string;
	action?: string;
	scheme?: string;
}

export function resolveControlDisplay(input: ControlDisplayInput, preferredScheme: ControlScheme) {
	const scheme = input.scheme && isControlScheme(input.scheme) ? input.scheme : preferredScheme;
	const mapping =
		(input.game && input.action ? getGameControlMapping(input.game, input.action) : undefined) ??
		(input.control ? getControlMapping(input.control, input.game) : undefined);

	return {
		scheme,
		value: mapping?.[scheme] ?? input.control ?? input.action ?? 'N/A',
		iconPath: mapping?.icons?.[scheme],
	};
}

export function renderControlDisplay(display: HTMLElement, preferredScheme: ControlScheme) {
	const { value, iconPath, scheme } = resolveControlDisplay(display.dataset, preferredScheme);
	const renderToken = String(Number(display.dataset.renderToken ?? '0') + 1);
	display.dataset.renderToken = renderToken;

	// Show the current input immediately, including when an icon is slow or unavailable.
	const key = document.createElement('kbd');
	key.className = 'control-key control-key--active';
	key.textContent = value;
	display.replaceChildren(key);
	const { game, action } = display.dataset;
	const binding = game && action && bindingFor(game, action, scheme);
	const tokens = binding ? parts(binding) : [{ label: value, icon: iconPath }];
	const images: [HTMLImageElement, string][] = [];
	const nodes = tokens.map((token) => {
		if (typeof token === 'string') return token;
		if (!token.icon) return token.label;
		const icon = new Image();
		icon.alt = token.label;
		icon.className = 'control-icon';
		icon.decoding = 'async';
		images.push([icon, withBasePath(token.icon)]);
		return icon;
	});
	// Keep the entire readable chord until every icon is ready. A failed image
	// leaves the text in place, and late loads cannot replace a newer scheme.
	let remaining = images.length;
	for (const [image, url] of images) {
		image.addEventListener('load', () => {
			if (--remaining === 0 && display.dataset.renderToken === renderToken) key.replaceChildren(...nodes);
		}, { once: true });
		image.src = url;
	}
}
