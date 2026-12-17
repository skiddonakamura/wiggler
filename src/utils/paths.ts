/** Add the configured deployment base to a site-root URL exactly once. */
export function withBasePath(path: string, base = import.meta.env?.BASE_URL ?? '/') {
	const prefix = base.replace(/\/+$/, '');

	if (
		!prefix ||
		!path.startsWith('/') ||
		path.startsWith('//') ||
		path === prefix ||
		path.startsWith(`${prefix}/`) ||
		path.startsWith(`${prefix}?`) ||
		path.startsWith(`${prefix}#`)
	) {
		return path;
	}

	return `${prefix}${path}`;
}

/** Convert a deployed pathname back to the route used by the content model. */
export function stripBasePath(pathname: string, base = import.meta.env?.BASE_URL ?? '/') {
	const prefix = base.replace(/\/+$/, '');

	if (prefix && pathname === prefix) return '/';
	if (prefix && pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);

	return pathname;
}
