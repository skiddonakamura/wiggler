const $ = id => document.getElementById(id);
const game = $('game'), weapon = $('weapon'), section = $('section'), editor = $('source');
let original, revision, uploaded, generation = 0;
const explanation = $('explanation').textContent, consent = $('consent').textContent;
const label = s => s.replaceAll('_', ' ').replace(/\b\w/g, c => c.toUpperCase());

async function request(url, input) {
  const response = await fetch(url, input ? {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
  } : {});
  const data = await response.json();
  if (!response.ok) throw Error(data.error || 'Request failed.');
  return data;
}
function report(text, error = false) {
  $('message').textContent = text;
  $('message').classList.toggle('error', error);
}
function tab(diff) {
  $('result').hidden = diff;
  $('diff').hidden = !diff;
  $('preview').setAttribute('aria-pressed', String(!diff));
  $('changes').setAttribute('aria-pressed', String(diff));
}
function invalidate() {
  generation++;
  revision = null;
  $('confirm').checked = false;
  $('links').hidden = true;
  $('approveLinks').checked = false;
  $('proposal').hidden = true;
  $('changes').disabled = true;
  $('saved').textContent = $('result').textContent = $('diff').textContent = '';
  $('notice').textContent = 'Make an edit, then choose Review changes.';
  tab(false);
}
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
function candidate() {
  // Textareas normalize CRLF. Retain original bytes unless the user edits.
  if (uploaded && editor.value === uploaded.replace(/\r\n?/g, '\n')) return uploaded;
  const base = uploaded || original.text;
  if (/\r(?!\n)/.test(base) || (base.includes('\r\n') && /(^|[^\r])\n/.test(base)))
    throw Error('Mixed line endings. Upload a consistent file instead of editing here.');
  return base.includes('\r\n') ? editor.value.replaceAll('\n', '\r\n') : editor.value;
}
function input() {
  return { id: original.id, base: original.base, commit: original.commit, text: candidate() };
}
async function render() {
  invalidate();
  const token = generation;
  try {
    const data = await request('/preview', input());
    if (token !== generation) return;
    revision = data.revision;
    $('changes').disabled = false;
    // Server renders an allowlisted Markdown subset with raw HTML disabled.
    $('result').innerHTML = data.html;
    let added = 0, removed = 0;
    for (const chunk of data.changes) {
      const span = document.createElement('span');
      span.className = chunk.added ? 'add' : chunk.removed ? 'remove' : '';
      if (chunk.added) added += chunk.count;
      if (chunk.removed) removed += chunk.count;
      span.textContent = chunk.value;
      $('diff').append(span);
    }
    $('notice').textContent = '+' + added + ' / −' + removed + ' lines · Approximate preview. Links disabled. Open Diff before export.';
    $('warnings').textContent = [...(uploaded ? ['Uploaded files may come from an older revision. Compare against the original.'] : []), ...data.warnings].join('\n');
    if (data.linkChange) {
      for (const side of ['before','after']) {
        $(side).textContent = data.linkChange[side].map((url, i) => (i + 1) + '. ' + url).join('\n') || 'No Math Hunter links';
      }
      $('links').hidden = false;
      tab(true);
    }
    $('proposal').hidden = false;
    $('save').disabled = true;
    report(original.id + ' · ' + (data.warnings.length ? 'Possible content loss. Check warnings below.' : 'Ready to compare.'), !!data.warnings.length);
  } catch (e) {
    if (token === generation) $('notice').textContent = e.message;
  }
}
function options(select, entries, preferred) {
  select.replaceChildren(...entries.map(([key, text]) => new Option(text, key)));
  if (entries.some(([key]) => key === preferred)) select.value = preferred;
}
async function start() {
  const guides = await request('/guides');
  const choices = values => [...new Set(values)].map(v => [v, label(v)]);
  function sections() {
    const prefix = game.value + '/weapons/' + weapon.value + '/';
    options(section, guides.filter(id => id.startsWith(prefix)).map(id => [
      id, label(id.split('/').pop().split('.')[0]) + (id.endsWith('.mdx') ? ' · MDX request only' : ''),
    ]), prefix + 'progression.md');
  }
  function weapons() {
    options(weapon, choices(guides.filter(id => id.startsWith(game.value + '/')).map(id => id.split('/')[2])), 'charge_blade');
    sections();
  }
  options(game, choices(guides.map(id => id.split('/')[0])), 'wilds');
  weapons();
  game.onchange = weapons;
  weapon.onchange = sections;
  $('load').onclick = async () => {
    const id = section.value;
    if (original && ($('note').value || (!original.reason && editor.value !== original.text.replace(/\r\n?/g, '\n') )) && !confirm('Discard your unsaved changes and switch guides?')) return;
    invalidate();
    original = uploaded = null;
    $('work').hidden = true;
    $('note').value = $('file').value = '';
    const token = generation;
    try {
      const data = await request('/source', { id });
      if (token !== generation) return;
      original = { ...data, id };
      const locked = Boolean(data.reason);
      $('panels').hidden = locked;
      $('proposal').hidden = !locked;
      $('save').disabled = true;
      $('save').textContent = locked ? 'Download change request' : 'Download proposal';
      $('warnings').textContent = '';
      $('explanation').textContent = locked ? 'Describe the exact heading, original card, proposed wording or full Math Hunter URL, and evidence. A maintainer must apply it. No guide source is included or changed.' : explanation;
      $('consent').textContent = locked ? 'I reviewed this note-only request. No PR will be created.' : consent;
      editor.value = original.text || '';
      if (!locked) {
        $('result').innerHTML = original.html;
        $('notice').textContent = 'Current source · Reading preview only. Links are inactive.';
      }
      $('work').hidden = false;
      $('base').textContent = 'Base ' + original.commit.slice(0, 8);
      report(locked ? id + ' · Request only. ' + data.reason : 'Editing ' + id + ' · Math Hunter link changes require confirmation. Card components require maintainer review.', locked);
    } catch (e) { report(e.message, true); }
  };
  await $('load').onclick();
}
editor.oninput = invalidate;
$('file').onchange = async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const token = generation;
  try {
    if (!/\.md$/i.test(file.name) || file.size > 262144) throw Error('Choose a UTF-8 .md file up to 256 KiB.');
    const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(await file.arrayBuffer());
    if (token !== generation) return;
    if (editor.value !== original.text.replace(/\r\n?/g, '\n') && !confirm('Replace unsaved editor changes with this upload?')) return;
    uploaded = text;
    editor.value = text;
    await render();
  } catch (err) { invalidate(); report(err.message + ' Previous editor text retained.', true); }
};
$('render').onclick = render;
$('preview').onclick = () => tab(false);
$('changes').onclick = () => tab(true);
$('download').onclick = () => download(original.id.replaceAll('/', '-'), original.text, 'text/markdown');
$('proposal').oninput = () => {
  $('save').disabled = !$('confirm').checked || !$('note').value.trim() || (!$('links').hidden && !$('approveLinks').checked);
};
$('save').onclick = async () => {
  const token = generation;
  try {
    const target = original.reason ? { mode: 'request', id: original.id, commit: original.commit, base: original.base } : input();
    const data = await request('/export', { ...target, reviewed: revision, linksReviewed: $('approveLinks').checked ? revision : null, confirmed: $('confirm').checked, note: $('note').value });
    if (token !== generation) return;
    download(original.id.replaceAll('/', '-') + '.review.json', JSON.stringify(data, null, 2), 'application/json');
    $('saved').textContent = 'Download requested. Share the file with a reviewer. No PR was created.';
  } catch (e) { $('saved').textContent = e.message; }
};
start().catch(e => report(e.message, true));
