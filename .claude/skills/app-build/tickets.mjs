#!/usr/bin/env node
// One command for each step, so a ticket takes minutes.
//   go Tama          gives Tama's next ticket, on its own branch. Claude never chooses a ticket itself
//   go Tama T4       goes back to one of Tama's own tickets, to fix it
//   look "Next"      opens the app in Chrome on a phone and a laptop size, taps "Next", takes pictures, lists errors
//   save "message"   checks that only this person's files changed, then commits and shares it
//   done "note"      the same, then opens the pull request
//   status           every ticket, its owner, and where it is up to
//   merge            merge lead only: merges what's ready, one at a time. Leaves out anything that breaks the app
//   plan             merge lead only: checks the tickets before anyone starts
//   sun              merge lead only: writes the sunrise for the board's Roadmap page
//   sun board.json   merge lead only: takes the order people chose on the board, so go follows it
// Nobody types in a status. It comes from branches and pull requests.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { spawn, spawnSync } from 'node:child_process';

const TARGET = 5, LIMIT = 10; // minutes for one ticket
const SUN = 'docs/design/roadmap.json', WHEN = ['Now', 'Next', 'Later'];

const DIR = 'docs/tickets';
const git = (...a) => { const r = spawnSync('git', a, { encoding: 'utf8' }); return { ok: r.status === 0, out: (r.stdout || '').trim(), err: (r.stderr || '').trim() }; };
const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean);
const list = (s) => (s || '').split(',').map((x) => x.trim().replace(/^`|`$/g, '')).filter((x) => x && x !== '-');
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const num = (id) => Number(id.slice(1));
const root = git('rev-parse', '--show-toplevel');
if (!root.ok) { console.error('Run this inside the team repo.'); process.exit(2); }
process.chdir(root.out);

// "plan" reads this folder. Everything else reads main, so an old branch never shows old owners.
function read(fromMain) {
  const onMain = fromMain ? lines(git('ls-tree', '--name-only', 'origin/main', `${DIR}/`).out).map((f) => f.replace(/^"|"$/g, '').split('/').pop()) : [];
  const isTicket = (f) => /^T\d+.*\.md$/i.test(f), main = onMain.some(isTicket);
  if (!main && !fs.existsSync(DIR)) return [];
  const found = (main ? onMain : fs.readdirSync(DIR)).filter(isTicket).map((file) => {
    const text = (main ? git('show', `origin/main:${DIR}/${file}`).out : fs.readFileSync(`${DIR}/${file}`, 'utf8')).replace(/\r/g, '');
    const head = (text.match(/^---\n([\s\S]*?)\n---/) || [])[1] || '';
    const v = Object.fromEntries(lines(head).filter((l) => l.includes(':')).map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).replace(/\s#.*$/, '').trim()]));
    return { file, text: text.replace(/^---\n[\s\S]*?\n---\n/, '').trim(), rice: v.rice || '', screens: v.screens || '', board: v.board || '', id: (v.id || '').toUpperCase(), title: v.title || '', sprint: v.sprint || '', owner: v.owner || '', branch: v.branch || '',
      files: list(v.files), waits: list(v['waits-for']).map((x) => x.toUpperCase()), checks: (text.match(/^- \[[ x]\] \S/gim) || []).length };
  }).sort((a, b) => num(a.id || 'T0') - num(b.id || 'T0'));
  const taken = new Set(found.map((t) => t.branch).filter(Boolean));
  for (const t of found) if (!t.branch && t.owner) {
    const b = `sprint${t.sprint}-${slug(t.owner)}`;
    t.branch = taken.has(b) ? `${b}-${t.id.toLowerCase()}` : b; taken.add(t.branch);
  }
  return found;
}
const same = (a, b) => slug(a) === slug(b);
const covers = (own, f) => own === f || (own.endsWith('/') && f.startsWith(own));
const clash = (a, b) => covers(a, b) || covers(b, a);

// RICE: reach x impact x confidence / effort. The board's numbers win over the ones in the ticket file.
function rice(t) { const [r, i, c, e] = list(t.rice).map(Number); return list(t.rice).length === 4 && good({ r, i, c, e }) ? { r, i, c, e } : null; }
const good = (x) => x && Number.isFinite(x.r) && x.r >= 0 && [0.25, 0.5, 1, 2, 3].includes(x.i) && [50, 80, 100].includes(x.c) && Number.isFinite(x.e) && x.e >= 0.5;
const score = (x) => x.r * x.i * x.c / 100 / x.e;
// The same rule as the sunrise on the board: each person's best tickets are Now, then Next, then Later. Ones moved by hand stay put.
function place(D) {
  const n = {}, at = {}, c = (t) => (n[t.ray] ||= [0, 0, 0]);
  for (const t of D.t) if (t.h != null) { at[t.id] = t.h; c(t)[t.h]++; }
  for (const t of D.t.filter((x) => x.h == null).sort((a, b) => score(b) - score(a))) { const k = c(t), h = D.rays[t.ray] === 'Spare' ? 2 : k[0] < D.cap[0] ? 0 : k[1] < D.cap[1] ? 1 : 2; at[t.id] = h; k[h]++; }
  return at;
}
const parse = (s) => { try { return JSON.parse(s); } catch { return null; } };
// Reads a sunrise, keeping only numbers and places. Names and owners always come from the ticket files.
function clean(d) {
  if (d && typeof d.state === 'string') d = parse(d.state);
  if (!Array.isArray(d?.t)) return null;
  const cap = [0, 1].map((i) => (Number.isInteger(d.cap?.[i]) && d.cap[i] >= 0 && d.cap[i] <= 12 ? d.cap[i] : i + 1));
  return { cap, goal: d.goal, t: new Map(d.t.filter(good).map((x) => [String(x.id), { r: x.r, i: x.i, c: x.c, e: x.e, h: [0, 1, 2].includes(x.h) ? x.h : null, ok: x.ok ? 1 : 0 }])) };
}
function sunrise(T, sprint, saved, goal) {
  const mine = T.filter((t) => t.sprint === sprint), people = [...new Set(mine.map((t) => (same(t.owner, 'spare') ? 'Spare' : t.owner)))].sort((a, b) => (a === 'Spare') - (b === 'Spare'));
  return { goal, rays: people, each: 1, cap: saved?.cap || [1, 2], t: mine.map((t) => ({ id: t.id, n: t.title, ray: people.findIndex((p) => same(p, t.owner)), ...(saved?.t.get(t.id) || { ...(rice(t) || { r: 1, i: 1, c: 50, e: 1 }), h: null, ok: 0 }), why: (t.text.split('\n')[0] || '').slice(0, 160) })) };
}
// Puts tickets in the order people should build them: by sprint, then Now, Next, Later, then the highest score.
function inOrder(T) {
  const saved = clean(parse(git('show', `origin/main:${SUN}`).out || (fs.existsSync(SUN) ? fs.readFileSync(SUN, 'utf8') : '')));
  const rank = new Map();
  for (const s of new Set(T.map((t) => t.sprint))) { const D = sunrise(T, s, saved), at = place(D); for (const t of D.t) rank.set(t.id, [Number(s), at[t.id], -score(t)]); }
  return [...T].sort((a, b) => { const x = rank.get(a.id), y = rank.get(b.id); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2] || num(a.id) - num(b.id); });
}

function problems(T) {
  const p = [], by = new Map(T.map((t) => [t.id, t]));
  if (!T.length) p.push(`There are no tickets in ${DIR} yet.`);
  T.forEach((t, i) => {
    const n = t.id || t.file;
    if (!/^T\d+$/.test(t.id)) p.push(`${t.file}: needs an id such as T3.`);
    else if (!new RegExp(`^${t.id}\\b`, 'i').test(t.file)) p.push(`${t.file}: the file name should start with ${t.id}.`);
    if (T.findIndex((x) => x.id === t.id) !== i) p.push(`${n}: two tickets have this number.`);
    if (!t.title) p.push(`${n}: needs a title.`);
    if (!/^[0-3]$/.test(t.sprint)) p.push(`${n}: sprint should be 0, 1, 2 or 3.`);
    if (!t.owner) p.push(`${n}: nobody owns it. Name one person, or write "spare" for an extra ticket.`);
    if (list(t.owner).length > 1 || / and |&/.test(t.owner)) p.push(`${n}: has more than one owner. Choose one, or split it.`);
    if (!t.files.length) p.push(`${n}: doesn't say which files it owns.`);
    if (!t.checks) p.push(`${n}: needs at least one check, written as "- [ ] ...".`);
    if (t.checks > 3) p.push(`${n}: has ${t.checks} checks, so it's too big for ${TARGET} minutes. Split it. Three is the most.`);
    if (t.sprint !== '0' && t.files.length > 3) p.push(`${n}: uses ${t.files.length} files. Three is the most.`);
    if (t.sprint !== '0' && !rice(t)) p.push(`${n}: needs its score, as "rice: 8, 3, 80, 1". That's reach (out of 10 users), impact (0.25, 0.5, 1, 2 or 3), confidence (100, 80 or 50) and effort (0.5 or more).`);
    for (const w of t.waits) {
      if (!by.has(w)) p.push(`${n}: waits for ${w}, which doesn't exist.`);
      else if (Number(by.get(w).sprint) > Number(t.sprint)) p.push(`${n}: waits for ${w}, which is in a later sprint.`);
      else if (by.get(w).sprint === t.sprint && !same(by.get(w).owner, t.owner)) p.push(`${n}: ${t.owner} can't start until ${by.get(w).owner} finishes ${w} in the same sprint. Put ${w} earlier, or change the split.`);
    }
    for (const o of T.slice(i + 1)) if (o.sprint === t.sprint) {
      if (t.owner && o.owner && !same(o.owner, t.owner)) for (const a of t.files) for (const b of o.files) if (clash(a, b)) p.push(`${t.id} (${t.owner}) and ${o.id} (${o.owner}) both own ${a.length > b.length ? a : b}. Give it to one of them.`);
      if (t.branch && o.branch === t.branch) p.push(`${t.id} and ${o.id} use the same branch, ${t.branch}.`);
    }
  });
  const loop = (id, seen) => seen.includes(id) || (by.get(id)?.waits || []).some((w) => loop(w, [...seen, id]));
  for (const t of T) if (loop(t.id, [])) p.push(`${t.id}: waits for itself, through other tickets.`);
  return p;
}

function states(T) {
  // Titles only: a squash merge keeps the pull request's title, and a merge commit has it on its first body line.
  const log = git('log', 'origin/main', '-n', '800', '--format=%s%x1f%b%x1e').out.split('\x1e').map((c) => { const [title, body = ''] = c.trim().split('\x1f'); return /^Merge pull request/.test(title) ? `${title}\n${lines(body)[0] || ''}` : title; }).join('\n');
  const prs = lines(git('ls-remote', 'origin', 'refs/pull/*/head').out).map((l) => { const [sha, ref] = l.split(/\s+/); return { sha, n: Number(ref.split('/')[2]) }; });
  const merged = (t) => new RegExp(`^${t.id}\\b`, 'm').test(log) || (t.branch && new RegExp(`^Merge pull request #\\d+ from \\S+?/${t.branch}$`, 'm').test(log));
  const done = new Set(T.filter(merged).map((t) => t.id));
  for (const t of T) {
    const ref = `origin/${t.branch}`, tip = t.branch ? git('rev-parse', '-q', '--verify', ref) : { ok: false };
    const inside = tip.ok && git('merge-base', '--is-ancestor', ref, 'origin/main').ok;
    const ahead = tip.ok && !inside;
    if (inside) done.add(t.id);
    const began = tip.ok ? lines(git('log', '--format=%ct %s', `origin/main..${ref}`).out).filter((l) => l.endsWith(` ${t.id}: started`)).pop() : '';
    t.mins = began ? Math.round((Date.now() / 1000 - Number(began.split(' ')[0])) / 60) : 0;
    t.pr = tip.ok && ahead ? prs.filter((p) => p.sha === tip.out).sort((a, b) => b.n - a.n)[0]?.n : undefined;
    t.changed = ahead ? lines(git('diff', '--name-only', `origin/main...${ref}`).out) : [];
    if (done.has(t.id)) { t.state = 'Merged'; t.pr = undefined; t.changed = []; }
    else if (ahead) {
      const m = git('merge-tree', '--write-tree', '--name-only', '--no-messages', 'origin/main', ref);
      t.conflict = m.ok ? [] : lines(m.out).slice(1);
      t.state = t.conflict.length ? 'Needs a fix' : t.pr ? 'Ready to merge' : 'Building';
    } else t.state = 'Not started';
  }
  for (const t of T) {
    t.waiting = t.waits.filter((w) => !done.has(w) && !same(T.find((x) => x.id === w)?.owner || '', t.owner));
    if (t.state === 'Not started' && t.waiting.length) t.state = 'Waiting';
  }
  return T;
}

const inRay = (D, at, p) => D.t.filter((t) => D.rays[t.ray] === p).sort((a, b) => at[a.id] - at[b.id] || score(b) - score(a) || num(a.id) - num(b.id));
const stop = (m, code = 1) => { console.error(m); process.exit(code); };
const gh = (...a) => { const r = spawnSync('gh', ['api', ...a], { encoding: 'utf8' }); let d = {}; try { d = JSON.parse(r.stdout); } catch {} return { ok: !r.error && r.status === 0, d, err: r.error ? 'gh is not installed' : d.message || (r.stderr || '').trim() }; };
const repo = () => { const m = git('remote', 'get-url', 'origin').out.match(/([^/:]+)\/([^/]+?)(\.git)?$/); return m ? { full: `${m[1]}/${m[2]}`, owner: m[1].toLowerCase(), name: m[2] } : { full: '', owner: 'your-organisation', name: 'team' }; };
const preview = (b) => { const r = repo(); const live = `https://${r.owner}.github.io/${r.name}/`; return b === 'main' ? live : `not published until merged into main (then ${live}). Open index.html on your laptop to try it`; };
const here = () => git('branch', '--show-current').out;
const mineHere = () => T.find((x) => x.branch === here());
const ownedBy = (t) => T.filter((x) => same(x.owner, t.owner) && x.sprint === t.sprint).flatMap((x) => x.files).filter((f, i, a) => a.indexOf(f) === i);
const allowed = (t, f) => t.sprint === '0' || ownedBy(t).some((o) => covers(o, f)) || f === `${DIR}/${t.file}` || f.startsWith('docs/design/');
const whose = (t, f) => { const o = T.find((x) => !same(x.owner, t.owner) && x.sprint === t.sprint && x.files.some((q) => covers(q, f))) || T.find((x) => !same(x.owner, t.owner) && x.files.some((q) => covers(q, f))); return o ? `belongs to ${o.owner} (${o.id})` : 'is not in this ticket, so ask the merge lead'; };
function strays(t) {
  const base = git('merge-base', 'origin/main', 'HEAD').out;
  const all = [...new Set([...lines(git('diff', '--name-only', base).out), ...lines(git('ls-files', '--others', '--exclude-standard').out)])];
  return all.filter((f) => !allowed(t, f));
}
function brief(t, again) {
  const shots = fs.existsSync('docs/design') ? fs.readdirSync('docs/design').filter((f) => t.screens.split(',').some((n) => n.trim() && new RegExp(`^0*${n.trim()}\\b`).test(f))).map((f) => `docs/design/${f}`) : [];
  const board = fs.existsSync('BOARD.md') ? (fs.readFileSync('BOARD.md', 'utf8').match(/https:\/\/claude\.ai\/\S+/) || [''])[0].replace(/[)_*.]+$/, '') : '';
  console.log(`${again ? 'Carry on with' : 'Start'} ${t.id}: ${t.title}\nOwner: ${t.owner}   Branch: ${t.branch}\n\n${t.text}\n\nChange only: ${ownedBy(t).join(', ')}`);
  if (board) console.log(`Look at the board: ${board}  Journey page, screen ${t.screens || '(see the ticket)'}${t.board ? `, elements ${t.board}` : ''}`);
  if (shots.length) console.log(`Start from: ${shots.join(', ')}`);
  console.log(`Preview: ${preview(t.branch)}\nAim for ${TARGET} minutes. Stop at ${LIMIT}, and share what works.`);
}
function push(t, msg) {
  const bad = strays(t);
  if (bad.length) stop(`Not saved. ${t.owner}'s ticket can't change:\n${bad.map((f) => `- ${f}: ${whose(t, f)}`).join('\n')}\nPut those back (git restore --source=origin/main --staged --worktree <file>, or delete new ones), then save again.`);
  git('add', '-A');
  if (git('diff', '--cached', '--name-only').out) { const c = git('commit', '-q', '-m', `${t.id}: ${msg.replace(new RegExp(`^${t.id}:?\\s*`, 'i'), '')}`); if (!c.ok) stop(c.err || c.out); }
  const p = git('push', '-q', '-u', 'origin', `HEAD:refs/heads/${t.branch}`); if (!p.ok) stop(p.err);
  const began = lines(git('log', '--format=%ct %s', 'origin/main..HEAD').out).filter((l) => l.endsWith(` ${t.id}: started`)).pop();
  return began ? Math.round((Date.now() / 1000 - Number(began.split(' ')[0])) / 60) : 0;
}

// The browser check: no installs, no test files. Uses the Chrome that is already there.
async function look(dir, taps, { quiet = false } = {}) {
  const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => p && fs.existsSync(p));
  if (!chrome) return { skipped: 'Chrome was not found on this computer' };
  const types = { html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' };
  const server = http.createServer((q, r) => {
    const f = path.join(dir, path.normalize(decodeURIComponent(q.url.split('?')[0])).replace(/^([/\\]|\.\.)+/, '') || 'index.html');
    if (q.url === '/favicon.ico') { r.writeHead(204); return r.end(); }
    if (!f.startsWith(dir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': `${types[f.split('.').pop()] || 'application/octet-stream'}; charset=utf-8`, 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const url = `http://127.0.0.1:${server.address().port}/index.html`, tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'look-'));
  const proc = spawn(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--disable-background-networking', '--remote-debugging-port=0', `--user-data-dir=${tmp}/profile`, 'about:blank'], { stdio: 'ignore' });
  const nap = (ms) => new Promise((ok) => setTimeout(ok, ms)), out = { errors: [], shots: [], text: '' };
  try {
    const portFile = `${tmp}/profile/DevToolsActivePort`;
    for (let i = 0; i < 100 && !fs.existsSync(portFile); i++) await nap(50);
    await nap(50);
    const [port, ws] = fs.readFileSync(portFile, 'utf8').split('\n');
    const sock = new WebSocket(`ws://127.0.0.1:${port}${ws}`); await new Promise((ok, no) => { sock.onopen = ok; sock.onerror = no; });
    let n = 0, sid; const wait = new Map(), note = (m) => { if (!out.errors.includes(m)) out.errors.push(m); };
    const cdp = (method, params = {}, s = sid) => new Promise((ok, no) => { const id = ++n; wait.set(id, [ok, no]); sock.send(JSON.stringify({ id, method, params, ...(s ? { sessionId: s } : {}) })); });
    let loaded = () => {};
    sock.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.id) { const [ok, no] = wait.get(m.id); wait.delete(m.id); return m.error ? no(new Error(m.error.message)) : ok(m.result); }
      const p = m.params;
      if (m.method === 'Page.loadEventFired') loaded();
      if (m.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true });
      if (m.method === 'Runtime.exceptionThrown') { const x = p.exceptionDetails; note(`${(x.exception?.description || x.text).split('\n')[0]} (${(x.url || '').split('/').slice(3).join('/')}:${x.lineNumber + 1})`); }
      if (m.method === 'Runtime.consoleAPICalled' && p.type === 'error') note(`console: ${p.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 200)}`);
      if (m.method === 'Network.responseReceived' && p.response.status >= 400 && p.response.url.startsWith(url.slice(0, -10))) note(`missing file: ${p.response.url.split('/').slice(3).join('/')}`);
    };
    const { targetId } = await cdp('Target.createTarget', { url: 'about:blank' }); sid = (await cdp('Target.attachToTarget', { targetId, flatten: true })).sessionId;
    for (const d of ['Page', 'Runtime', 'Network']) await cdp(`${d}.enable`);
    const run = async (f, ...a) => (await cdp('Runtime.evaluate', { expression: `(${f})(${a.map((x) => JSON.stringify(x)).join(',')})`, returnByValue: true, awaitPromise: true })).result.value;
    for (const [name, width, height] of [['phone', 390, 844], ['laptop', 1280, 800]]) {
      await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: name === 'phone' });
      const ready = new Promise((ok) => { loaded = ok; }); await cdp('Page.navigate', { url }); await Promise.race([ready, nap(5000)]);
      await run(() => localStorage.clear()); const again = new Promise((ok) => { loaded = ok; }); await cdp('Page.reload'); await Promise.race([again, nap(5000)]); await nap(150);
      for (const tap of taps) {
        const got = await run((t) => {
          const seen = (e) => { const r = e.getBoundingClientRect(); return r.width && r.height && getComputedStyle(e).visibility !== 'hidden'; };
          const eq = t.match(/^([^=]+)=(.*)$/s), words = (e) => (e.getAttribute('aria-label') || e.innerText || e.value || '').trim().replace(/\s+/g, ' ').toLowerCase();
          if (eq) { const k = eq[1].trim(), f = [...document.querySelectorAll('input,textarea,select')].filter(seen).find((e) => e.id === k.replace('#', '') || e.name === k || [...(e.labels || [])].some((l) => l.innerText.trim().toLowerCase().startsWith(k.toLowerCase()))); if (!f) return 0; f.value = eq[2]; f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('change', { bubbles: true })); return 1; }
          const all = t.startsWith('#') || t.startsWith('.') ? [...document.querySelectorAll(t)] : [...document.querySelectorAll('button,a,label,summary,[role],[onclick],[tabindex],input[type=submit],li')].filter((e) => words(e).includes(t.toLowerCase())).sort((a, b) => words(a).length - words(b).length);
          const e = all.filter(seen)[0]; if (!e) return 0; e.scrollIntoView({ block: 'center' }); if (e.disabled) return 2; e.click(); return 1;
        }, tap);
        if (got !== 1) { note(got === 2 ? `"${tap}" is turned off at that point (${name})` : `nothing to tap called "${tap}" (${name})`); break; }
        await nap(200);
      }
      const wide = await run(() => document.documentElement.scrollWidth - innerWidth); if (wide > 1) note(`${name}: the page is ${wide}px too wide, so it scrolls sideways`);
      if (name === 'phone') out.text = ((await run(() => document.body.innerText)) || '').replace(/\s*\n\s*/g, ' / ').slice(0, 400);
      if (!quiet) { const f = `${tmp}/${name}.png`; fs.writeFileSync(f, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).data, 'base64')); out.shots.push(f); }
    }
    sock.close();
  } catch (e) { out.errors.push(`The browser check itself failed: ${e.message || e}`); } finally { proc.kill(); server.close(); server.closeAllConnections?.(); }
  return out;
}
// Opens the app as it is in a commit or tree, without touching this folder.
async function open(tree) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'app-')));
  spawnSync('git', ['--work-tree', dir, 'checkout', '-q', tree, '--', '.'], { env: { ...process.env, GIT_INDEX_FILE: `${dir}.index` } });
  return fs.existsSync(`${dir}/index.html`) ? look(dir, [], { quiet: true }) : { errors: [] };
}
const tell = (r, secs) => {
  if (r.skipped) return console.log(`${r.skipped}. Open the preview link instead.`);
  console.log(`${r.errors.length ? `Problems:\n- ${r.errors.join('\n- ')}` : 'No errors.'}\nOn the phone screen: ${r.text || '(nothing)'}\nPictures: ${r.shots.join('  ')}${secs ? `\n(${secs}s)` : ''}`);
};

const [cmd = 'status', ...args] = process.argv.slice(2);

// Runs before every file edit (see .claude/settings.json). It stops Claude changing someone else's file.
if (cmd === 'guard') {
  let call = {}; try { call = JSON.parse(fs.readFileSync(0, 'utf8')); } catch {}
  const f = call.tool_input?.file_path || call.tool_input?.notebook_path; if (!f) process.exit(0);
  const rel = path.relative(fs.realpathSync(process.cwd()), path.join(fs.existsSync(path.dirname(path.resolve(f))) ? fs.realpathSync(path.dirname(path.resolve(f))) : path.dirname(path.resolve(f)), path.basename(f))).split(path.sep).join('/');
  if (rel.startsWith('..')) process.exit(0);
  var T = read(true); const t = mineHere();
  if (!t || allowed(t, rel)) process.exit(0);
  stop(`${rel} ${whose(t, rel)}. This branch is ${t.owner}'s ${t.id}, which can only change: ${ownedBy(t).join(', ')}. Don't look for a way round this. Tell ${t.owner} what's needed and who to ask.`, 2);
}

const local = cmd === 'plan' || (cmd === 'sun' && /^(sprint0-|plan)/.test(here())); // still being written, so not on main yet
if (!['plan', 'look'].includes(cmd) && !git('fetch', '-q', '--prune', 'origin', '+refs/heads/*:refs/remotes/origin/*').ok) console.error('Could not reach GitHub, so this may be out of date.');
var T = read(!local);
if (!T.length && !['plan', 'look'].includes(cmd)) { console.log('There are no tickets yet. The merge lead makes them with app-roadmap.'); process.exit(0); }

if (cmd === 'plan') {
  const p = problems(T);
  if (p.length) stop('Fix these before anyone starts:\n- ' + p.join('\n- '));
  for (const t of T) console.log(`${t.id}  sprint ${t.sprint}  ${t.owner}: ${t.title}\n    branch ${t.branch}   files ${t.files.join(', ')}`);
  console.log('\nEvery ticket has one owner and is small enough, and nobody shares a file in the same sprint.');
} else if (cmd === 'sun') {
  states(T);
  const from = args.find((a) => /\.json$/i.test(a)), page = (args.find((a) => /^page=p\d+$/.test(a)) || '').slice(5), goalArg = (args.find((a) => a.startsWith('goal=')) || '').slice(5).trim();
  const open = T.filter((t) => t.sprint !== '0' && t.state !== 'Merged').map((t) => Number(t.sprint)), all = T.filter((t) => t.sprint !== '0').map((t) => Number(t.sprint));
  if (!all.length) stop('There are no tickets for a building sprint yet.');
  const sprint = String(open.length ? Math.min(...open) : Math.max(...all));
  const before = parse((local ? '' : git('show', `origin/main:${SUN}`).out) || (fs.existsSync(SUN) ? fs.readFileSync(SUN, 'utf8') : ''));
  if (from && !fs.existsSync(from)) stop(`There's no file called ${from}.`);
  const got = from ? clean(parse(fs.readFileSync(from, 'utf8'))) : clean(before);
  if (from && !got) stop(`${from} isn't a sunrise from the board. Save the block's "state" field in it, just as it is.`);
  let goal = Array.isArray(got?.goal) && got.goal.every((g) => typeof g === 'string') ? got.goal.slice(0, 2).map((g) => g.slice(0, 18)) : ['Our user', 'can do it'];
  if (goalArg) { const w = goalArg.split(/\s+/); let k = 1; while (k < w.length && Math.abs(w.slice(0, k + 1).join(' ').length - w.slice(k + 1).join(' ').length) <= Math.abs(w.slice(0, k).join(' ').length - w.slice(k).join(' ').length)) k++; goal = [w.slice(0, k).join(' '), w.slice(k).join(' ')]; if (goal.some((g) => g.length > 18)) stop('The goal has to fit on the sun. Use about five short words, such as goal="A nurse can swap a shift".'); }
  const D = sunrise(T, sprint, got, goal), at = place(D), text = JSON.stringify(D, null, 1) + '\n';
  for (const p of D.rays) console.log(`${p}: ${inRay(D, at, p).map((t) => `${t.id} ${t.n} (${WHEN[at[t.id]]}, ${Math.round(score(t) * 10) / 10})`).join(', then ')}`);
  for (const t of T.filter((x) => x.sprint === sprint)) for (const w of t.waits) if (at[w] > at[t.id]) console.log(`Note: ${t.id} is ahead of ${w}, but needs it first, so go gives out ${w} before it.`);
  if (!from) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sun-')), lookFile = '.claude/skills/app-roadmap/look.json', { logo, ...look } = (fs.existsSync(lookFile) && parse(fs.readFileSync(lookFile, 'utf8'))) || {}, state = JSON.stringify({ ...D, look });
    if (state.length > 15500) stop('There are too many tickets for one sunrise. Shorten the first line of each ticket.');
    fs.writeFileSync(`${tmp}/block.json`, JSON.stringify({ ...(page ? { page } : {}), type: 'html', x: 0, y: 160, w: 1280, h: Math.max(720, 200 + 40 * D.t.length), html: fs.readFileSync('.claude/skills/app-roadmap/sun.html', 'utf8'), state }));
    fs.writeFileSync(`${tmp}/state.json`, JSON.stringify({ state }));
    if (logo) fs.writeFileSync(`${tmp}/logo.json`, JSON.stringify({ ...(page ? { page } : {}), type: 'image', x: 1280 - logo.w, y: 160 - 24 - logo.h, w: logo.w, h: logo.h, alt: logo.alt, src: logo.src }));
    console.log(`\nNew block for the board: ${tmp}/block.json${logo ? `\nLogo, to sit above it: ${tmp}/logo.json` : ''}\nAlready on the board: update only its state, from ${tmp}/state.json`);
  }
  if (local || !read(true).some((t) => t.sprint === sprint)) { fs.mkdirSync(path.dirname(SUN), { recursive: true }); fs.writeFileSync(SUN, text); console.log(`Saved a copy in ${SUN}. It goes in with the tickets.`); }
  else if (from && text !== git('show', `origin/main:${SUN}`).out + '\n') {
    // A small pull request of its own, made without touching this folder, so it never waits for anyone's ticket.
    const idx = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'idx-')), 'index'), env = { ...process.env, GIT_INDEX_FILE: idx };
    const g = (input, ...a) => { const r = spawnSync('git', a, { encoding: 'utf8', env, input }); if (r.status) stop(r.stderr.trim()); return r.stdout.trim(); };
    const blob = g(text, 'hash-object', '-w', '--stdin'); g('', 'read-tree', 'origin/main'); g('', 'update-index', '--add', '--cacheinfo', `100644,${blob},${SUN}`);
    const c = g('', 'commit-tree', g('', 'write-tree'), '-p', 'origin/main', '-m', 'Plan: the order from the board'), b = `plan-order-${c.slice(0, 7)}`;
    const p = git('push', '-q', 'origin', `${c}:refs/heads/${b}`); if (!p.ok) stop(p.err);
    const o = gh(`repos/${repo().full}/pulls`, '-f', 'title=Plan: the order from the board', '-f', `head=${b}`, '-f', 'base=main', '-f', 'body=The order and scores from the Roadmap page.');
    const m = o.ok ? gh('-X', 'PUT', `repos/${repo().full}/pulls/${o.d.number}/merge`, '-f', 'merge_method=merge') : o;
    console.log(m.ok ? 'Shared with everyone. From now on, go follows this order.' : `Couldn't merge it here (${m.err}). With your GitHub tool, merge ${b} into main, titled "Plan: the order from the board".`);
  } else if (from) console.log('Nothing has changed since last time.');
} else if (cmd === 'go') {
  const pick = /^T\d+$/i.test(args.at(-1) || '') ? args.pop().toUpperCase() : '', who = args.join(' ').trim(), names = [...new Set(T.map((t) => t.owner).filter((o) => o && !same(o, 'spare')))];
  if (!who) stop(`Whose ticket? Ask their name, then run: go <name>. Names: ${names.join(', ')}`);
  const hit = names.filter((n) => same(n, who)), near = hit.length ? hit : names.filter((n) => slug(n).startsWith(slug(who)));
  if (near.length !== 1) stop(`${near.length ? 'More than one person matches' : 'No tickets for'} "${who}". Names: ${names.join(', ')}. Ask them which one, don't guess.`);
  states(T);
  const mine = inOrder(T.filter((t) => same(t.owner, near[0])));
  const begun = (id) => T.find((x) => x.id === id)?.state !== 'Not started', first = (s) => mine.find((t) => t.state === s && (s !== 'Not started' || t.waits.every(begun)));
  const t = pick ? mine.find((x) => x.id === pick) : first('Needs a fix') || first('Building') || first('Not started');
  if (pick && !t) stop(`${pick} isn't ${near[0]}'s ticket.`);
  if (t?.state === 'Merged') stop(`${t.id} is already merged. Ask the merge lead for a new ticket for this change.`);
  if (t?.state === 'Waiting') stop(`${t.id} has to wait until ${t.waiting.join(', ')} is merged.`);
  if (!t) stop(`${near[0]} has nothing to build right now.\n${mine.map((x) => `- ${x.id} ${x.title}: ${x.state.toLowerCase()}${x.waiting.length ? ` for ${x.waiting.join(', ')}` : ''}`).join('\n')}\nAsk the merge lead for another ticket${T.some((x) => same(x.owner, 'spare') && x.state !== 'Merged') ? ` (spare: ${T.filter((x) => same(x.owner, 'spare') && x.state !== 'Merged').map((x) => `${x.id} ${x.title}`).join(', ')})` : ''}, or help with the demo. Don't take someone else's.`, 0);
  if (t.branch !== here() && git('status', '--porcelain').out) stop('There is unsaved work on this branch. Run save first.');
  if (t.state === 'Not started') {
    // Their last ticket may still be waiting to be merged. Build on top of it, so they never have to stop.
    // Choose the one that already has the most in it, because tickets aren't always built in number order.
    const size = (x) => Number(git('rev-list', '--count', `origin/main..origin/${x.branch}`).out);
    const last = mine.filter((x) => x.state === 'Ready to merge' && x.sprint === t.sprint).sort((a, b) => size(a) - size(b)).pop();
    const a = git('switch', '-q', '-C', t.branch, '--no-track', last ? `origin/${last.branch}` : 'origin/main'); if (!a.ok) stop(a.err);
    git('commit', '-q', '--allow-empty', '-m', `${t.id}: started`);
    const b = git('push', '-q', '-u', 'origin', t.branch); if (!b.ok) stop(`Someone has just started ${t.id}. Ask ${t.owner}.`);
    brief(t, false);
  } else {
    const a = git('switch', '-q', t.branch); if (!a.ok) stop(a.err);
    git('pull', '-q', '--ff-only');
    brief(t, true);
    if (t.state === 'Needs a fix') console.log(`\nFirst: it clashes with main in ${t.conflict.join(', ')}. Run git merge origin/main, keep what both people meant, then save.`);
  }
} else if (cmd === 'look') {
  const t0 = Date.now(), r = await look(process.cwd(), args); tell(r, ((Date.now() - t0) / 1000).toFixed(1)); process.exit(r.errors?.length ? 1 : 0);
} else if (cmd === 'save' || cmd === 'done') {
  const t = mineHere(); if (!t) stop(`No ticket uses the branch "${here()}". Run go <name> first.`);
  if (cmd === 'done') { const v = fs.existsSync('index.html') ? await look(process.cwd(), [], { quiet: true }) : {}; if (v.errors?.length) stop(`Not ready. The app opens with a problem:\n- ${v.errors.join('\n- ')}\nFix that, then run done again.`); }
  const m = push(t, cmd === 'save' ? args.join(' ') || t.title : t.title);
  console.log(`Saved ${t.id}. ${m} minute${m === 1 ? '' : 's'} so far.\nLive in about a minute: ${preview(t.branch)}`);
  if (cmd === 'save' && m >= LIMIT) console.log(`Time's up for this ticket. Run done now with what works, and ask the merge lead for a new ticket for the rest.`);
  if (cmd === 'done') {
    const open = states(T).find((x) => x.id === t.id), body = `${t.text.split('\n')[0]}\n\nNot checked: ${args.join(' ') || 'nothing noted'}`;
    if (open.pr) console.log(`Pull request #${open.pr} is up to date.`);
    else {
      const r = gh(`repos/${repo().full}/pulls`, '-f', `title=${t.id}: ${t.title}`, '-f', `head=${t.branch}`, '-f', 'base=main', '-f', `body=${body}`);
      console.log(r.ok ? `Pull request #${r.d.number} is open. Tell the merge lead.` : /already exists/i.test(JSON.stringify(r.d)) ? 'The pull request is up to date.' : `Couldn't open the pull request here (${r.err}). Open one with your GitHub tool: from ${t.branch} into main, titled "${t.id}: ${t.title}".`);
    }
    console.log(`Next: run go ${t.owner}`);
  }
} else if (cmd === 'status') {
  states(T);
  for (const s of [...new Set(T.map((t) => t.sprint))].sort()) {
    console.log(`\nSprint ${s}`);
    for (const t of inOrder(T).filter((x) => x.sprint === s)) {
      const more = t.conflict?.length ? `clashes with main in ${t.conflict.join(', ')}` : t.state === 'Waiting' ? `for ${t.waiting.join(', ')}` : t.state === 'Ready to merge' ? `pull request #${t.pr}` : t.state === 'Building' ? `${t.mins} min${t.mins >= LIMIT ? ', over time: go and help' : ''}` : '';
      console.log(`  ${t.id.padEnd(4)}${t.state.padEnd(15)}${(t.owner || 'nobody yet').padEnd(12)}${t.title}${more ? `  (${more})` : ''}`);
    }
  }
  const ready = T.filter((t) => t.state === 'Ready to merge');
  if (ready.length) console.log(`\nReady to merge: ${ready.map((t) => `${t.id} (#${t.pr})`).join(', ')}`);
} else if (cmd === 'merge') {
  const broken = new Set(); let last = '';
  for (;;) {
    states(T);
    const t = T.find((x) => x.state === 'Ready to merge' && !broken.has(x.id) && !x.waiting.length && !x.waits.some((w) => T.find((y) => y.id === w)?.state !== 'Merged'));
    if (!t) break;
    if (t.id === last) stop(`GitHub hasn't finished merging ${t.id} yet. Run merge again in a moment.`);
    // Try the combined app first, so a broken ticket never reaches main.
    const tree = lines(git('merge-tree', '--write-tree', '--no-messages', 'origin/main', `origin/${t.branch}`).out)[0], v = await open(tree);
    if (v.errors?.length) { broken.add(t.id); console.log(`Left out ${t.id}, because the app breaks with it:\n- ${v.errors.join('\n- ')}\n  ${t.owner} types: go ${t.owner} ${t.id}`); continue; }
    const r = gh('-X', 'PUT', `repos/${repo().full}/pulls/${t.pr}/merge`, '-f', 'merge_method=merge');
    if (!r.ok) stop(`Couldn't merge ${t.id} (#${t.pr}) here: ${r.err}. Merge it with your GitHub tool, then run merge again.`);
    last = t.id; git('fetch', '-q', '--prune', 'origin', '+refs/heads/*:refs/remotes/origin/*');
    console.log(`Merged ${t.id}: ${t.title}${v.skipped ? '' : '. The app still opens with no errors.'}`);
  }
  const left = T.filter((x) => ['Needs a fix', 'Building', 'Ready to merge'].includes(x.state));
  console.log(left.length ? `Not merged:\n${left.map((x) => `- ${x.id} ${x.owner}: ${x.state.toLowerCase()}`).join('\n')}` : 'Everything that was ready is merged.');
  console.log(`Team app: ${preview('main')}`);
} else stop('Use: go <name>, look, save, done, status, merge, plan or sun', 2);
process.exit(process.exitCode || 0);
