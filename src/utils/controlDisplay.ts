import { getControlMapping } from './controlsMapping.ts';
import { getGameControlMapping } from './gameControls.ts';
import { isControlScheme, type ControlScheme } from './controlSchemes.ts';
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
	const { value, iconPath } = resolveControlDisplay(display.dataset, preferredScheme);
	const renderToken = String(Number(display.dataset.renderToken ?? '0') + 1);
	display.dataset.renderToken = renderToken;

	// Show the current input immediately, including when an icon is slow or unavailable.
	const key = document.createElement('kbd');
	key.className = 'control-key control-key--active';
	key.textContent = value;
	display.replaceChildren(key);
	if (!iconPath) return;

	const icon = new Image();
	icon.alt = value;
	icon.className = 'control-icon';
	icon.decoding = 'async';
	icon.addEventListener('load', () => {
		if (display.dataset.renderToken === renderToken) key.replaceChildren(icon);
	}, { once: true });
	icon.src = withBasePath(iconPath);
}
