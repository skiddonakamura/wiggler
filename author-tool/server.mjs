import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { originalPreview, digest, limit, review } from './review.mjs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' });
const head = () => git('rev-parse', 'HEAD').trim();
const root = 'src/content/docs/';
const media = { png: 'png', jpg: 'jpeg', jpeg: 'jpeg', webp: 'webp', gif: 'gif' };
const files = { '/': ['index.html', 'text/html'], '/app.js': ['app.js', 'text/javascript'], '/style.css': ['style.css', 'text/css'] };

export function catalog() {
  const paths = git('ls-tree', '-rz', '--name-only', 'HEAD', 'src/content/docs', 'public').split('\0');
  const guides = paths.filter(p => /^src\/content\/docs\/(wilds|rise|world)\/weapons\/[a-z_]+\/(guide|progression|endgame|data)\.mdx?$/.test(p)).map(p => p.slice(root.length));
  const assets = new Set(paths.filter(p => /^public\/[\w./-]+\.(png|jpe?g|gif|webp)$/i.test(p)).map(p => p.slice(6)));
  return { guides, assets, commit: head() };
}

function read(path) {
  if (realpathSync(path) !== resolve(path)) throw Error('Linked files are unsupported.');
  return readFileSync(path);
}

export function source(id, catalog) {
  if (!catalog.guides.includes(id)) throw Error('Select a supported Markdown guide.');
  const path = root + id;
  const bytes = read(path);
  const text = new TextDecoder('utf8', { fatal: true, ignoreBOM: true }).decode(bytes);
  if (catalog.commit !== head() || git('show', catalog.commit + ':' + path) !== text)
    throw Error('The checkout changed or has local edits. Reconcile it before preparing a proposal.');
  const info = { path, base: digest(bytes), commit: catalog.commit };
  if (id.endsWith('.mdx')) return { ...info, reason: 'MDX may contain executable components. Cards and controls are locked.' };
  try { return { ...info, text, html: originalPreview(text, catalog.assets) }; }
  catch (error) { return { ...info, reason: error.message }; }
}

export function prepare(input, catalog, exporting) {
  const original = source(input.id, catalog);
  if (original.base !== input.base || original.commit !== input.commit)
    throw Error('Stale source. Reload and compare your update against the current version.');
  if (original.reason) {
    if (!exporting || input.mode !== 'request' || input.text !== undefined || input.confirmed !== true ||
        typeof input.note !== 'string' || !input.note.trim() || input.note.length > 800)
      throw Error(original.reason);
    return { format: 'wiggler-request-v1', ...original, note: input.note };
  }
  const result = review(original.text, input.text, catalog.assets);
  const revision = digest(input.text);
  if (!exporting) return { ...result, revision };
  if (input.reviewed !== revision || input.confirmed !== true || typeof input.note !== 'string' ||
      !input.note.trim() || input.note.length > 800) throw Error('Review this exact revision and explain its source.');
  if (result.linkChange && input.linksReviewed !== revision)
    throw Error('Confirm the Math Hunter link changes for this exact revision.');
  return { format: 'wiggler-review-v1', path: original.path, commit: original.commit,
    base: original.base, revision, note: input.note, warnings: result.warnings, linkChange: result.linkChange, linksReviewed: result.linkChange ? revision : null, text: input.text };
}

export function server(catalogue = catalog()) {
  return createServer(async (req, res) => {
    const host = '127.0.0.1:' + req.socket.localPort;
    res.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self'; frame-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    function send(status, data, type = 'application/json') {
      res.writeHead(status, { 'Content-Type': type + '; charset=utf-8' });
      res.end(type === 'application/json' ? JSON.stringify(data) : data);
    }
    try {
      if (req.headers.host !== host || (req.headers.origin && req.headers.origin !== 'http://' + host))
        return send(403, { error: 'Loopback only.' });
      const url = req.url;
      if (req.method === 'GET') {
        if (Object.hasOwn(files, url)) {
          const [file, type] = files[url];
          return send(200, read('author-tool/' + file), type);
        }
        if (url === '/guides') return send(200, catalogue.guides);
        if (url.startsWith('/media/') && catalogue.assets.has(url.slice(6)))
          return send(200, read('public' + url.slice(6)), 'image/' + media[url.split('.').pop().toLowerCase()]);
      }
      if (req.method !== 'POST' || !['/source','/preview','/export'].includes(url)) return send(404, {});
      if (req.headers.origin !== 'http://' + host || req.headers['content-type'] !== 'application/json')
        return send(403, { error: 'Only same-origin JSON requests are accepted.' });
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 2 * limit + 4096) return send(413, { error: 'Upload too large.' });
        chunks.push(chunk);
      }
      const input = JSON.parse(new TextDecoder('utf8', { fatal: true }).decode(Buffer.concat(chunks)));
      send(200, url === '/source' ? source(input.id, catalogue) : prepare(input, catalogue, url === '/export'));
    } catch (error) {
      send(400, { error: error.code || error instanceof SyntaxError ? 'Could not read the requested guide or upload.' : error.message });
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const app = server();
  app.listen(0, '127.0.0.1', () => console.log('Open http://127.0.0.1:' + app.address().port + '/ • Ctrl+C to stop'));
}
