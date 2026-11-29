const I = {
  play:'<svg class="f" viewBox="0 0 16 16"><path d="M4.5 2.8v10.4a.5.5 0 0 0 .77.42l8.1-5.2a.5.5 0 0 0 0-.84l-8.1-5.2a.5.5 0 0 0-.77.42z"/></svg>',
  pause:'<svg class="f" viewBox="0 0 16 16"><rect x="3.5" y="2.5" width="3" height="11" rx="1"/><rect x="9.5" y="2.5" width="3" height="11" rx="1"/></svg>',
  prev:'<svg class="f" viewBox="0 0 16 16"><path d="M3 3h1.6v10H3zM13 3.2v9.6a.4.4 0 0 1-.62.33L5.6 8.33a.4.4 0 0 1 0-.66l6.78-4.8a.4.4 0 0 1 .62.33z"/></svg>',
  next:'<svg class="f" viewBox="0 0 16 16"><path d="M11.4 3H13v10h-1.6zM3 3.2v9.6a.4.4 0 0 0 .62.33l6.78-4.8a.4.4 0 0 0 0-.66L3.62 2.87A.4.4 0 0 0 3 3.2z"/></svg>',
  shuffle:'<svg viewBox="0 0 16 16"><path d="M2 4h2.5c3 0 3.5 8 6.5 8H14M2 12h2.5c1 0 1.7-1 2.3-2M14 4h-3c-1 0-1.700.9-2.300 2M12 2l2 2-2 2M12 10l2 2-2 2"/></svg>',
  repeat:'<svg viewBox="0 0 16 16"><path d="M3 7V6a2 2 0 0 1 2-2h8M13 4l-2-2M13 4l-2 2M13 9v1a2 2 0 0 1-2 2H3M3 12l2 2M3 12l2-2"/></svg>',
  plus:'<svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg>',
  x:'<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
  lib:'<svg viewBox="0 0 16 16"><path d="M3 3v10M7 3v10M11 4l3 .8-2 8.4-3-.8z"/></svg>',
  globe:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12"/></svg>',
  list:'<svg viewBox="0 0 16 16"><path d="M2 4h12M2 8h12M2 12h7"/></svg>',
  gear:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="2"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.400 1.400M11.200 11.200l1.400 1.400M3.400 12.600l1.400-1.400M11.200 4.800l1.400-1.400"/></svg>',
  mini:'<svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="10" rx="2"/><rect x="8" y="8" width="4.500" height="3" rx=".7"/></svg>',
  vol:'<svg viewBox="0 0 16 16"><path d="M2 6v4h2.500L8 13V3L4.500 6zM10.500 5.500a3.500 3.500 0 0 1 0 5"/></svg>',
  min:'<svg viewBox="0 0 16 16"><path d="M3 8h10"/></svg>',
  max:'<svg viewBox="0 0 16 16"><rect x="3.500" y="3.500" width="9" height="9" rx="1"/></svg>'
};
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt = (s) => !isFinite(s) || s == null ? '–:––' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const uid = () => Math.random().toString(36).slice(2, 10);

const THEMES = {
  midnight:{n:'Midnight',void:'#08090a',carbon:'#0f1011',obsidian:'#161718',graphite:'#23252a',smoke:'#383b3f',ash:'#62666d',fog:'#8a8f98',mist:'#d0d6e0',paper:'#ffffff',h1:'rgba(255,255,255,.05)',h2:'rgba(255,255,255,.08)',accent:'#e4f222'},
  violet:{n:'Violet',void:'#0a0812',carbon:'#120f1e',obsidian:'#19152a',graphite:'#2a2440',smoke:'#40386a',ash:'#6e6690',fog:'#9a92bd',mist:'#ddd8f5',paper:'#ffffff',h1:'rgba(255,255,255,.05)',h2:'rgba(255,255,255,.09)',accent:'#8b5cf6'},
  ocean:{n:'Ocean',void:'#050a10',carbon:'#0a131c',obsidian:'#101c28',graphite:'#1b2b3c',smoke:'#2d4359',ash:'#5d7790',fog:'#8aa4bb',mist:'#d3e2ee',paper:'#ffffff',h1:'rgba(255,255,255,.05)',h2:'rgba(255,255,255,.09)',accent:'#02b8cc'},
  forest:{n:'Forest',void:'#060a07',carbon:'#0c130d',obsidian:'#121c14',graphite:'#1e2d21',smoke:'#304535',ash:'#5f7b66',fog:'#8aa791',mist:'#d4e6d8',paper:'#ffffff',h1:'rgba(255,255,255,.05)',h2:'rgba(255,255,255,.09)',accent:'#3ddc84'},
  rose:{n:'Rose',void:'#0b0708',carbon:'#150f11',obsidian:'#1e1619',graphite:'#2e2326',smoke:'#493a3e',ash:'#7d6368',fog:'#a98a90',mist:'#eed7db',paper:'#ffffff',h1:'rgba(255,255,255,.05)',h2:'rgba(255,255,255,.09)',accent:'#ff5d7a'},
  light:{n:'Light',void:'#f4f4f6',carbon:'#ffffff',obsidian:'#f0f0f3',graphite:'#e1e2e7',smoke:'#c6c8d0',ash:'#8a8f98',fog:'#62666d',mist:'#2b2d33',paper:'#08090a',h1:'rgba(0,0,0,.05)',h2:'rgba(0,0,0,.08)',accent:'#5e6ad2'}
};
const TKEYS = ['void','carbon','obsidian','graphite','smoke','ash','fog','mist','paper','h1','h2'];
const AU = 'https://api.audius.co/v1';
const online = { q: '', items: [], loading: false, err: '' };
const seen = new Map();
let S, view = { type: 'library' }, search = '';
let queue = [], qi = -1, shuffle = false, repeat = 0, curId = null;
const audio = new Audio();
audio.preload = 'auto';

// ---------- persistence ----------
let saveT;
function save(now) {
  clearTimeout(saveT);
  saveT = setTimeout(async () => {
    const failed = await api.save(S);
    if (failed && failed.length) toast('Сочетание занято системой: ' + failed.map(k => HK[k]).join(', '));
  }, now ? 0 : 120);
}
const HK = { mini: 'Мини-плеер', toggle: 'Показать / скрыть окно', playPause: 'Пауза / воспроизведение', next: 'Следующий трек', prev: 'Предыдущий трек' };

// ---------- helpers ----------
const track = (id) => S.tracks.find(t => t.id === id) || seen.get(id);
let accentCss = '#e4f222';
function applyTheme() {
  const s = S.settings, r = document.documentElement.style, th = THEMES[s.theme] || THEMES.midnight;
  TKEYS.forEach(k => r.setProperty('--' + k, th[k]));
  accentCss = s.accent || th.accent;
  r.setProperty('--accent', accentCss);
  r.setProperty('--radius', (s.radius ?? 12) + 'px');
  const n = parseInt(accentCss.slice(1), 16), lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255));
  r.setProperty('--on-accent', lum > 150 ? '#08090a' : '#ffffff');
  document.body.classList.toggle('compact', !!s.compact);
  applyGlowVars();
}
let ge = [0, 0, 0, 0], vizTick = 0;
function applyGlowVars() {
  const s = S.settings, sp = s.glowSpeed ?? 55, spd = sp <= 50 ? 2.2 - 1.2 * sp / 50 : 1 - 0.65 * (sp - 50) / 50;
  document.documentElement.style.setProperty('--spd', spd.toFixed(3));
  const g = $('.glow'); if (g) g.classList.toggle('mix', !!s.glowMix);
}
// each blob follows its own frequency band; fast attack, soft release
function glowFrame(t) {
  const g = $('.glow'); if (!g) return;
  const s = S.settings, base = (s.glow ?? 50) / 100, react = (s.glowReact ?? 70) / 100;
  for (let i = 0; i < 4; i++) {
    const tgt = Math.min(1, t[i] * react * 1.5);
    ge[i] += (tgt - ge[i]) * (tgt > ge[i] ? 0.45 : 0.07);
    g.children[i].firstElementChild.style.setProperty('--e', ge[i].toFixed(3));
  }
  g.style.opacity = Math.min(1, base * (0.55 + ge[0] * 0.7));
  g.style.transform = 'scaleY(' + (1 + ge[0] * 0.55 * react).toFixed(3) + ')';
}
function toast(msg) {
  document.querySelectorAll('.toast').forEach(e => e.remove());
  const e = document.createElement('div'); e.className = 'toast'; e.textContent = msg;
  document.body.append(e); setTimeout(() => e.remove(), 2600);
}
function menu(x, y, items) {
  closeMenu();
  const m = document.createElement('div'); m.className = 'menu';
  items.forEach(it => {
    if (it === '-') return m.append(document.createElement('hr'));
    if (it.label && !it.fn) { const l = document.createElement('div'); l.className = 'lbl'; l.textContent = it.label; return m.append(l); }
    const b = document.createElement('button'); b.textContent = it.label; if (it.danger) b.className = 'danger';
    b.onclick = () => { closeMenu(); it.fn(); }; m.append(b);
  });
  document.body.append(m);
  const w = m.offsetWidth, h = m.offsetHeight;
  m.style.left = Math.min(x, innerWidth - w - 8) + 'px'; m.style.top = Math.min(y, innerHeight - h - 8) + 'px';
  const off = (e) => { if (e.target.closest && e.target.closest('.menu')) return; closeMenu(); removeEventListener('mousedown', off, true); };
  setTimeout(() => addEventListener('mousedown', off, true), 0);
}
const closeMenu = () => document.querySelectorAll('.menu').forEach(e => e.remove());
function ask(title, value = '', ok = 'Сохранить') {
  return new Promise(res => {
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<div><h2>${esc(title)}</h2><input type="text" value="${esc(value)}" maxlength="60"><div class="row"><button class="btn" data-c>Отмена</button><button class="btn primary" data-o>${ok}</button></div></div>`;
    document.body.append(m);
    const inp = $('input', m); inp.focus(); inp.select();
    const done = (v) => { m.remove(); res(v); };
    $('[data-c]', m).onclick = () => done(null);
    $('[data-o]', m).onclick = () => done(inp.value.trim() || null);
    inp.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') done(inp.value.trim() || null); if (e.key === 'Escape') done(null); };
  });
}

// ---------- library ----------
function parseName(p) {
  const base = p.split(/[\\/]/).pop().replace(/\.[^.]+$/, '').replace(/_/g, ' ');
  const m = base.match(/^(.+?)\s+[-–—]\s+(.+)$/);
  return m ? { artist: m[1].trim(), title: m[2].trim() } : { artist: '', title: base.trim() };
}
async function addPaths(paths) {
  const exts = /\.(mp3|flac|wav|ogg|m4a|aac|opus|webm)$/i;
  const fresh = paths.filter(p => exts.test(p) && !S.tracks.some(t => t.path === p));
  fresh.forEach(p => S.tracks.push({ id: uid(), path: p, dur: null, ...parseName(p) }));
  if (fresh.length) {
    save(); render();
    toast(fresh.length === 1 ? 'Трек добавлен' : `Добавлено треков: ${fresh.length}`);
    for (const p of fresh) {
      const t = S.tracks.find(x => x.path === p), a = new Audio();
      a.preload = 'metadata'; a.src = api.toUrl(p);
      a.onloadedmetadata = () => { t.dur = a.duration; save(); renderList(); };
    }
  } else if (paths.length) toast('Нет новых аудиофайлов');
}
async function pick() { addPaths(await api.pickFiles()); }

function currentList() {
  if (view.type === 'online') return online.items;
  let ids = view.type === 'playlist' ? (S.playlists.find(p => p.id === view.id)?.ids || []) : S.tracks.map(t => t.id);
  let ts = ids.map(track).filter(Boolean);
  if (search) { const q = search.toLowerCase(); ts = ts.filter(t => (t.title + ' ' + t.artist).toLowerCase().includes(q)); }
  return ts;
}
function ensureLib(tid) { if (!S.tracks.some(t => t.id === tid)) { const t = seen.get(tid); if (t) S.tracks.push({ ...t }); } }
function addToPlaylist(tid, pid) {
  ensureLib(tid);
  const p = S.playlists.find(x => x.id === pid);
  if (p.ids.includes(tid)) return toast('Уже в плейлисте «' + p.name + '»');
  p.ids.push(tid); save(); render(); toast('Добавлено в «' + p.name + '»');
}
async function newPlaylist(tid) {
  const name = await ask('Новый плейлист', '', 'Создать'); if (!name) return;
  const p = { id: uid(), name, ids: [] }; S.playlists.push(p);
  if (tid) { ensureLib(tid); p.ids.push(tid); }
  save(); view = { type: 'playlist', id: p.id }; render();
}
function trackMenu(x, y, t) {
  const items = [{ label: 'Добавить в плейлист' }];
  S.playlists.forEach(p => items.push({ label: (p.ids.includes(t.id) ? '✓ ' : '') + p.name, fn: () => addToPlaylist(t.id, p.id) }));
  items.push({ label: '+ Новый плейлист…', fn: () => newPlaylist(t.id) });
  if (view.type === 'online') { if (!S.tracks.some(x => x.id === t.id)) items.push('-', { label: 'Сохранить в библиотеку', fn: () => { ensureLib(t.id); save(); render(); toast('Сохранено в библиотеку'); } }); return menu(x, y, items); }
  if (view.type === 'playlist') items.push('-', { label: 'Убрать из плейлиста', fn: () => { const p = S.playlists.find(p => p.id === view.id); p.ids = p.ids.filter(i => i !== t.id); save(); render(); } });
  items.push('-', { label: 'Удалить из библиотеки', danger: true, fn: () => removeTrack(t.id) });
  menu(x, y, items);
}
function removeTrack(id) {
  S.tracks = S.tracks.filter(t => t.id !== id); S.playlists.forEach(p => p.ids = p.ids.filter(i => i !== id));
  if (curId === id) { audio.pause(); audio.removeAttribute('src'); curId = null; queue = []; qi = -1; pushPlayer(); }
  save(); render();
}

// ---------- audio graph: equalizer + analyser ----------
let ctx, an, filters = [], bins, vizDirty = false;
const EQF = [60, 230, 910, 3600, 14000];
function ensureGraph() {
  if (!ctx) {
    try {
      ctx = new AudioContext();
      let node = ctx.createMediaElementSource(audio);
      filters = EQF.map((f, i) => {
        const b = ctx.createBiquadFilter(); b.type = i === 0 ? 'lowshelf' : i === 4 ? 'highshelf' : 'peaking';
        b.frequency.value = f; b.Q.value = 1; b.gain.value = (S.settings.eq || [])[i] || 0; node.connect(b); node = b; return b;
      });
      an = ctx.createAnalyser(); an.fftSize = 512; an.smoothingTimeConstant = 0.78; bins = new Uint8Array(an.frequencyBinCount);
      node.connect(an); an.connect(ctx.destination);
    } catch (e) { console.error(e); ctx = null; return; }
  }
  if (ctx.state === 'suspended') ctx.resume();
}
function vizLoop() {
  requestAnimationFrame(vizLoop);
  const c = $('#viz'), g = c && c.getContext('2d');
  if (!(an && !audio.paused)) {
    glowFrame([0.1, 0.07, 0.05, 0.04]);
    if (vizDirty && g) { g.clearRect(0, 0, c.width, c.height); vizDirty = false; api.pushViz({ l: [], b: 0 }); }
    return;
  }
  an.getByteFrequencyData(bins);
  const avg = (x, y) => { let s = 0; for (let i = x; i < y; i++) s += bins[i]; return s / (y - x) / 255; };
  const b0 = avg(1, 4), sh = (v) => Math.pow(v, 1.25) * 1.3;
  glowFrame([sh(b0), sh(avg(4, 11)) * 1.3, sh(avg(11, 32)) * 1.9, sh(avg(32, 96)) * 3.2]);
  const N = 64, lv = [];
  for (let i = 0; i < 24; i++) lv.push(+(bins[Math.floor(Math.pow(i / 24, 1.5) * bins.length * 0.75)] / 255).toFixed(2));
  if ((vizTick++ & 1) === 0) api.pushViz({ l: lv, b: +b0.toFixed(2) });
  if (!(S.settings.viz && g)) return;
  vizDirty = true;
  const w = c.width, h = c.height, bw = w / N, grad = g.createLinearGradient(0, h, 0, 0);
  grad.addColorStop(0, accentCss + '99'); grad.addColorStop(1, accentCss + '00');
  g.clearRect(0, 0, w, h); g.fillStyle = grad;
  for (let i = 0; i < N; i++) {
    const v = bins[Math.floor(Math.pow(i / N, 1.5) * bins.length * 0.75)] / 255, bh = Math.max(2, v * v * h * 1.05);
    g.fillRect(i * bw + 1.5, h - bh, Math.max(1, bw - 3), bh);
  }
}
function sizeViz() { const c = $('#viz'); if (c) { c.width = c.clientWidth * devicePixelRatio; c.height = c.clientHeight * devicePixelRatio; } }
addEventListener('resize', sizeViz);

// ---------- audius ----------
async function au(p, params = {}) {
  const u = new URL(AU + p); u.searchParams.set('app_name', 'Xfiy');
  Object.entries(params).forEach(([k, v]) => u.searchParams.set(k, v));
  const h = S.settings.audiusKey ? { Authorization: 'Bearer ' + S.settings.audiusKey } : {};
  const r = await fetch(u, { headers: h });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return (await r.json()).data;
}
const mapAu = (t) => ({ id: 'a_' + t.id, rid: t.id, src: 'audius', title: t.title, artist: t.user?.name || '', dur: t.duration, art: t.artwork?.['150x150'] || t.artwork?.['480x480'] || '' });
async function loadOnline() {
  const src = S.settings.onlineSrc || 'audius';
  online.loading = true; online.err = ''; renderList();
  try {
    let items;
    if (src === 'jamendo') {
      if (!(S.settings.jamendoId || '').trim()) throw new Error('вставьте Client ID Jamendo в Настройки → Источники музыки');
      items = (await jam(online.q ? { search: online.q } : { order: 'popularity_week' })).map(mapJ).filter(t => t.url);
    } else {
      const d = online.q ? await au('/tracks/search', { query: online.q }) : await au('/tracks/trending', { time: 'week' });
      items = (d || []).filter(t => t.is_streamable !== false).map(mapAu);
    }
    online.items = items; items.forEach(t => seen.set(t.id, t));
  } catch (e) { online.err = 'Не удалось загрузить: ' + e.message; online.items = []; }
  online.loading = false; renderList();
}
const mapJ = (t) => ({ id: 'j_' + t.id, rid: t.id, src: 'jamendo', title: t.name, artist: t.artist_name || '', dur: +t.duration || null, art: t.image || t.album_image || '', url: t.audio || '' });
async function jam(params) {
  const id = (S.settings.jamendoId || '').trim(); if (!id) throw new Error('нужен Client ID Jamendo');
  const u = new URL('https://api.jamendo.com/v3.0/tracks/');
  Object.entries({ client_id: id, format: 'json', limit: 30, audioformat: 'mp32', imagesize: 200, ...params }).forEach(([k, v]) => u.searchParams.set(k, v));
  const d = await api.jsonGet(u.toString());
  if (d.headers && d.headers.status === 'failed') throw new Error(d.headers.error_message || 'ошибка Jamendo');
  return d.results || [];
}
async function srcOf(t) {
  if (t.src === 'jamendo') {
    let url = t.url;
    if (!url) { const r = await jam({ id: t.rid }); url = r[0] && r[0].audio; }
    if (!url) throw new Error('нет ссылки');
    return api.toRemote(url);
  }
  if (t.src !== 'audius') return api.toUrl(t.path);
  try { return await au('/tracks/' + t.rid + '/stream', { no_redirect: 'true' }); }
  catch { return AU + '/tracks/' + t.rid + '/stream?app_name=Xfiy'; }
}

// ---------- playback ----------
let playTok = 0;
async function playTrack(id, list) {
  const t = track(id); if (!t) return;
  if (list) queue = list.map(x => x.id);
  qi = queue.indexOf(id); curId = id; t.bad = false;
  renderPlayer(); renderList();
  const tok = ++playTok;
  let url; try { url = await srcOf(t); } catch { return toast('Не удалось получить поток'); }
  if (tok !== playTok) return;
  audio.crossOrigin = 'anonymous';
  audio.src = url; ensureGraph(); audio.play().catch(() => {}); pushPlayer();
}
function step(dir, auto) {
  if (!queue.length) return;
  if (auto && repeat === 2) { audio.currentTime = 0; audio.play(); return; }
  let n;
  if (shuffle && queue.length > 1) { do n = Math.floor(Math.random() * queue.length); while (n === qi); }
  else { n = qi + dir; if (n >= queue.length) { if (repeat === 1 || !auto) n = 0; else { audio.pause(); return; } } if (n < 0) n = queue.length - 1; }
  playTrack(queue[n]);
}
function toggle() { if (!curId) { const l = currentList(); if (l.length) playTrack(l[0].id, l); return; } ensureGraph(); audio.paused ? audio.play() : audio.pause(); }
audio.onended = () => step(1, true);
audio.onerror = () => { const t = track(curId); if (t && audio.src) { t.bad = true; toast('Не удалось воспроизвести: ' + t.title); renderList(); } };
audio.onplay = audio.onpause = () => { renderPlayer(); renderList(); pushPlayer(); };
let lastTick = 0;
audio.ontimeupdate = () => { updateSeek(); const n = Date.now(); if (n - lastTick > 400) { lastTick = n; pushPlayer(); } };
audio.onloadedmetadata = () => { const t = track(curId); if (t && !t.dur && isFinite(audio.duration)) { t.dur = audio.duration; save(); } updateSeek(); pushPlayer(); };
function pushPlayer() {
  const t = track(curId), cs = getComputedStyle(document.documentElement), vars = {};
  TKEYS.forEach(k => vars[k] = cs.getPropertyValue('--' + k).trim());
  api.pushPlayer({ title: t ? t.title : 'Ничего не играет', artist: t ? t.artist : '', playing: !audio.paused, pos: audio.currentTime || 0,
    dur: audio.duration || 0, art: t ? (t.art || '') : '', accent: accentCss, onAccent: cs.getPropertyValue('--on-accent').trim(), radius: S.settings.radius, vars });
}
api.onCmd((c, v) => {
  if (c === 'playpause') toggle(); else if (c === 'next') step(1); else if (c === 'prev') step(-1);
  else if (c === 'seek' && audio.duration) audio.currentTime = v * audio.duration;
});

// ---------- rendering ----------
function render() { renderSide(); renderMain(); renderPlayer(); sizeViz(); }
function renderSide() {
  const side = $('.side');
  side.innerHTML = `
    <button class="nav ${view.type === 'library' ? 'on' : ''}" data-v="library">${I.lib}<span>Библиотека</span><small>${S.tracks.length}</small></button>
    <button class="nav ${view.type === 'online' ? 'on' : ''}" data-v="online">${I.globe}<span>Онлайн</span></button>
    <button class="nav ${view.type === 'settings' ? 'on' : ''}" data-v="settings">${I.gear}<span>Настройки</span></button>
    <div class="sec">Плейлисты<button title="Новый плейлист" data-new>${I.plus}</button></div>
    ${S.playlists.map(p => `<button class="nav ${view.type === 'playlist' && view.id === p.id ? 'on' : ''}" data-p="${p.id}">${I.list}<span>${esc(p.name)}</span><small>${p.ids.length}</small></button>`).join('')}
    ${S.playlists.length ? '' : '<p style="padding:6px 12px;color:var(--ash);font-size:12px">Создайте плейлист и перетаскивайте в него треки</p>'}`;
  side.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { view = { type: b.dataset.v }; search = ''; render(); if (view.type === 'online' && !online.items.length && !online.loading) loadOnline(); });
  side.querySelectorAll('[data-p]').forEach(b => {
    b.onclick = () => { view = { type: 'playlist', id: b.dataset.p }; search = ''; render(); };
    b.oncontextmenu = (e) => { e.preventDefault(); playlistMenu(e.clientX, e.clientY, b.dataset.p); };
    b.ondragover = (e) => { e.preventDefault(); b.classList.add('drop'); };
    b.ondragleave = () => b.classList.remove('drop');
    b.ondrop = (e) => { e.preventDefault(); b.classList.remove('drop'); const id = e.dataTransfer.getData('text/xfiy'); if (id) addToPlaylist(id, b.dataset.p); };
  });
  $('[data-new]', side).onclick = () => newPlaylist();
}
function playlistMenu(x, y, pid) {
  menu(x, y, [
    { label: 'Переименовать', fn: async () => { const p = S.playlists.find(p => p.id === pid); const n = await ask('Название плейлиста', p.name); if (n) { p.name = n; save(); render(); } } },
    { label: 'Удалить плейлист', danger: true, fn: () => { S.playlists = S.playlists.filter(p => p.id !== pid); if (view.id === pid) view = { type: 'library' }; save(); render(); } }
  ]);
}
function renderMain() {
  const m = $('.main');
  if (view.type === 'settings') return renderSettings(m);
  if (view.type === 'online') {
    m.innerHTML = `<div class="head"><div><h1>Онлайн</h1><div class="sub">${online.q ? 'Результаты: ' + esc(online.q) : 'Популярное на этой неделе'}</div></div>
      <div class="tools"><div class="seg">${[['audius', 'Audius'], ['jamendo', 'Jamendo']].map(([k, n]) => `<button class="${(S.settings.onlineSrc || 'audius') === k ? 'on' : ''}" data-src="${k}">${n}</button>`).join('')}</div><input type="text" id="oq" placeholder="Трек или исполнитель" value="${esc(online.q)}"><button class="btn primary" id="os">Найти</button></div></div><div id="list"></div>`;
    const go = () => { online.q = $('#oq').value.trim(); loadOnline(); renderMain(); };
    document.querySelectorAll('[data-src]').forEach(b => b.onclick = () => { S.settings.onlineSrc = b.dataset.src; online.items = []; save(); loadOnline(); renderMain(); });
    $('#os').onclick = go; $('#oq').onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') go(); };
    return renderList();
  }
  const pl = view.type === 'playlist' ? S.playlists.find(p => p.id === view.id) : null;
  const total = pl ? pl.ids.length : S.tracks.length;
  m.innerHTML = `<div class="head"><div><h1>${pl ? esc(pl.name) : 'Библиотека'}</h1><div class="sub">${total} ${plural(total)}</div></div>
    <div class="tools"><input type="text" id="q" placeholder="Поиск" value="${esc(search)}">
    ${pl ? `<button class="btn" id="pm">Ещё</button>` : ''}
    <button class="btn ${total ? '' : 'primary'}" id="add">${I.plus}Добавить песни</button></div></div><div id="list"></div>`;
  $('#add').onclick = pick;
  if (pl) $('#pm').onclick = (e) => { const r = e.target.getBoundingClientRect(); playlistMenu(r.left, r.bottom + 4, pl.id); };
  $('#q').oninput = (e) => { search = e.target.value; renderList(); };
  renderList();
}
const plural = (n) => (n % 10 === 1 && n % 100 !== 11) ? 'трек' : ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)) ? 'трека' : 'треков';
function renderList() {
  const box = $('#list'); if (!box) return;
  const ts = currentList(), on = view.type === 'online';
  if (on && online.loading) { box.innerHTML = '<div class="empty"><p>Загрузка…</p></div>'; return; }
  if (on && online.err) { box.innerHTML = `<div class="empty"><p>${esc(online.err)}</p></div>`; return; }
  if (!ts.length) {
    const pl = view.type === 'playlist';
    box.innerHTML = `<div class="empty"><p>${on ? 'Ничего не найдено. Попробуйте другой запрос.' : search ? 'Ничего не найдено' : pl ? 'В плейлисте пока пусто. Перетащите сюда треки из библиотеки или добавьте через меню «+».' : 'Перетащите аудиофайлы в окно или выберите их на компьютере. Поддерживаются MP3, FLAC, WAV, OGG, M4A, OPUS. Или откройте «Онлайн» и найдите музыку в интернете.'}</p>${!search && !pl && !on ? `<button class="btn primary" id="add2">${I.plus}Добавить песни</button>` : ''}</div>`;
    const b = $('#add2'); if (b) b.onclick = pick; return;
  }
  box.innerHTML = `<div class="list"><div class="tr th"><span></span><span>Название</span><span>Исполнитель</span><span class="d">Время</span><span></span></div>${ts.map((t, i) =>
    `<div class="tr ${t.id === curId ? 'cur' : ''} ${t.bad ? 'bad' : ''}" draggable="true" data-id="${t.id}">
      <span class="n">${t.id === curId && !audio.paused ? '<span class="eq"><i></i><i></i><i></i></span>' : i + 1}</span>
      <span class="t">${t.art ? `<img class="th-art" src="${esc(t.art)}" loading="lazy">` : '<span class="th-art"></span>'}${esc(t.title)}${t.src && t.src !== 'local' && !on ? '<span class="tag">web</span>' : ''}</span>
      <span class="a">${esc(t.artist || '—')}</span><span class="d">${fmt(t.dur)}</span>
      <span class="act"><button data-add title="В плейлист">${I.plus}</button>${on ? '' : `<button data-del title="Удалить">${I.x}</button>`}</span></div>`).join('')}</div>`;
  box.querySelectorAll('.tr[data-id]').forEach(r => {
    const t = track(r.dataset.id);
    r.ondblclick = () => playTrack(t.id, ts);
    r.ondragstart = (e) => e.dataTransfer.setData('text/xfiy', t.id);
    r.oncontextmenu = (e) => { e.preventDefault(); trackMenu(e.clientX, e.clientY, t); };
    $('[data-add]', r).onclick = (e) => { const b = e.currentTarget.getBoundingClientRect(); trackMenu(b.left, b.bottom + 4, t); };
    const d = $('[data-del]', r);
    if (d) d.onclick = () => view.type === 'playlist'
      ? (() => { const p = S.playlists.find(p => p.id === view.id); p.ids = p.ids.filter(i => i !== t.id); save(); render(); })() : removeTrack(t.id);
  });
}
function renderPlayer() {
  const t = track(curId), p = $('.pc');
  const cov = t ? (t.art ? `<img src="${esc(t.art)}">` : esc((t.title || '?').trim().charAt(0).toUpperCase())) : '♪';
  p.innerHTML = `
    <div class="np"><div class="cov">${cov}</div><div class="nt"><b>${t ? esc(t.title) : 'Ничего не играет'}</b><span>${t ? esc(t.artist || 'Неизвестный исполнитель') : 'Дважды щёлкните по треку'}</span></div></div>
    <div class="ctr"><div class="btns">
      <button class="ib ${shuffle ? 'on' : ''}" id="sh" title="Перемешать">${I.shuffle}</button>
      <button class="ib" id="pv" title="Назад">${I.prev}</button>
      <button class="play" id="pp" title="Играть / пауза">${audio.paused ? I.play : I.pause}</button>
      <button class="ib" id="nx" title="Вперёд">${I.next}</button>
      <button class="ib ${repeat ? 'on' : ''}" id="rp" title="Повтор">${I.repeat}${repeat === 2 ? '<b style="font:10px var(--mono);margin-left:1px">1</b>' : ''}</button></div>
      <div class="seek"><span id="cur">0:00</span><input type="range" id="sk" min="0" max="1000" value="0"><span id="dur">0:00</span></div></div>
    <div class="right"><button class="ib" id="mn" title="Мини-плеер (${esc(S.settings.hotkeys.mini || '')})">${I.mini}</button>${I.vol}<input type="range" id="vl" min="0" max="100" value="${Math.round(audio.volume * 100)}"></div>`;
  $('#pp').onclick = toggle; $('#nx').onclick = () => step(1); $('#pv').onclick = () => step(-1);
  $('#sh').onclick = () => { shuffle = !shuffle; renderPlayer(); };
  $('#rp').onclick = () => { repeat = (repeat + 1) % 3; renderPlayer(); };
  $('#mn').onclick = () => api.win('mini');
  const sk = $('#sk'); sk.oninput = () => { if (audio.duration) audio.currentTime = sk.value / 1000 * audio.duration; };
  const vl = $('#vl'); const setV = () => { audio.volume = vl.value / 100; vl.style.setProperty('--p', vl.value + '%'); S.settings.volume = +vl.value; save(); };
  vl.oninput = setV; vl.style.setProperty('--p', vl.value + '%');
  updateSeek();
}
function updateSeek() {
  const sk = $('#sk'); if (!sk || document.activeElement === sk && false) return;
  const d = audio.duration || 0, c = audio.currentTime || 0, v = d ? c / d * 1000 : 0;
  sk.value = v; sk.style.setProperty('--p', v / 10 + '%'); $('#cur').textContent = fmt(c); $('#dur').textContent = fmt(d);
}

// ---------- settings ----------
const ACCENTS = ['#e4f222', '#3ddc84', '#02b8cc', '#6366f1', '#8b5cf6', '#ff5d7a', '#ff9f43', '#ffffff'];
const EQN = ['60 Гц', '230 Гц', '910 Гц', '3.6 кГц', '14 кГц'];
const PRESETS = { 'Плоский': [0, 0, 0, 0, 0], 'Бас': [8, 5, 0, -1, 0], 'Вокал': [-2, 0, 4, 3, 0], 'Яркий': [-1, 0, 1, 4, 6] };
function renderSettings(m) {
  const s = S.settings; s.eq = s.eq || [0, 0, 0, 0, 0];
  const slider = (k, min, max, unit) => `<div class="ctl"><input type="range" min="${min}" max="${max}" value="${s[k]}" data-s="${k}"><span class="val">${s[k]}${unit}</span></div>`;
  const tog = (k) => `<button class="tg ${s[k] ? 'on' : ''}" data-t="${k}" role="switch" aria-checked="${!!s[k]}"></button>`;
  const keep = m.scrollTop;
  m.innerHTML = `<div class="head"><div><h1>Настройки</h1><div class="sub">Всё сохраняется рядом с программой, в папке XfiyData</div></div></div>
  <div class="set">
    <div class="card"><h3>Тема</h3>
      <div class="themes">${Object.entries(THEMES).map(([k, t]) => `<button class="theme ${s.theme === k ? 'on' : ''}" data-th="${k}"><div class="pv" style="background:${t.void};border:1px solid ${t.smoke}"><i style="background:${t.accent};height:40%"></i><i style="background:${t.accent};height:80%"></i><i style="background:${t.accent};height:55%"></i><i style="background:${t.graphite};height:100%"></i></div>${t.n}</button>`).join('')}</div>
      <div class="line"><div><b>Акцентный цвет</b><small>Кнопки, прогресс, визуализатор</small></div><div class="sw">${ACCENTS.map(c => `<button data-c="${c}" style="background:${c}" class="${s.accent === c ? 'on' : ''}" aria-label="${c}"></button>`).join('')}<input type="color" value="${s.accent}" id="cc"></div></div>
      <div class="line"><div><b>Свечение фона</b><small>Подсветка реагирует на бас</small></div>${slider('glow', 0, 100, '%')}</div>
      <div class="line"><div><b>Реакция на музыку</b><small>Как сильно пульсирует свечение</small></div>${slider('glowReact', 0, 100, '%')}</div>
      <div class="line"><div><b>Скорость движения</b><small>Дрейф световых пятен</small></div>${slider('glowSpeed', 0, 100, '%')}</div>
      <div class="line"><div><b>Разноцветное свечение</b><small>Пятна разных оттенков</small></div>${tog('glowMix')}</div>
      <div class="line"><div><b>Анимация плеера</b><small>Спектр за панелью управления</small></div>${tog('viz')}</div>
      <div class="line"><div><b>Прозрачность окна</b></div>${slider('opacity', 30, 100, '%')}</div>
      <div class="line"><div><b>Прозрачность мини-плеера</b></div>${slider('miniOpacity', 30, 100, '%')}</div>
      <div class="line"><div><b>Скругление углов</b></div>${slider('radius', 0, 20, 'px')}</div>
      <div class="line"><div><b>Компактный список</b></div>${tog('compact')}</div></div>
    <div class="card"><h3>Эквалайзер</h3>
      <div class="presets">${Object.keys(PRESETS).map(n => `<button class="btn" data-pr="${n}">${n}</button>`).join('')}</div>
      <div class="eqs">${EQN.map((n, i) => `<div class="line"><b style="font-weight:400">${n}</b><div class="ctl"><input type="range" min="-12" max="12" value="${s.eq[i]}" data-e="${i}"><span class="val">${s.eq[i] > 0 ? '+' : ''}${s.eq[i]} дБ</span></div></div>`).join('')}</div></div>
    <div class="card"><h3>Мини-плеер</h3>
      <div class="line"><div><b>Поверх всех окон</b></div>${tog('miniOnTop')}</div>
      <div class="line"><div><b>Скрывать основное окно</b><small>Когда открывается мини-плеер</small></div>${tog('hideMainOnMini')}</div></div>
    <div class="card"><h3>Горячие клавиши (работают во всей системе)</h3>
      ${Object.keys(HK).map(k => `<div class="line"><div><b>${HK[k]}</b></div><div class="ctl"><button class="key" data-k="${k}">${esc(s.hotkeys[k] || 'не задано')}</button><button class="ib" data-x="${k}" title="Очистить">${I.x}</button></div></div>`).join('')}</div>
    <div class="card"><h3>Источники музыки (API)</h3>
      <div class="line"><div><b>Jamendo Client ID</b><small>Вставьте ключ — появится вкладка Jamendo в «Онлайн». Бесплатно: devportal.jamendo.com</small></div><input type="text" class="key-in" id="jk" placeholder="Client ID" value="${esc(s.jamendoId || '')}"></div>
      <div class="line"><div><b>Audius API-ключ</b><small>Необязательно, повышает лимиты. Бесплатно: api.audius.co/plans</small></div><input type="text" class="key-in" id="ak" placeholder="Bearer token" value="${esc(s.audiusKey || '')}"></div></div>
    <div><button class="btn danger" id="reset">Сбросить оформление</button></div></div>`;
  m.scrollTop = keep;
  m.querySelectorAll('[data-s]').forEach(r => r.oninput = () => {
    s[r.dataset.s] = +r.value; r.nextElementSibling.textContent = r.value + (r.dataset.s === 'radius' ? 'px' : '%'); applyTheme(); save();
  });
  m.querySelectorAll('[data-e]').forEach(r => r.oninput = () => {
    const i = +r.dataset.e; s.eq[i] = +r.value; r.nextElementSibling.textContent = (r.value > 0 ? '+' : '') + r.value + ' дБ'; if (filters[i]) filters[i].gain.value = +r.value; save();
  });
  m.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => { s.eq = [...PRESETS[b.dataset.pr]]; s.eq.forEach((v, i) => filters[i] && (filters[i].gain.value = v)); save(); renderSettings(m); });
  m.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { s[b.dataset.t] = !s[b.dataset.t]; applyTheme(); save(); renderSettings(m); });
  m.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { s.theme = b.dataset.th; s.accent = THEMES[s.theme].accent; applyTheme(); save(); pushPlayer(); renderSettings(m); });
  m.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { s.accent = b.dataset.c; applyTheme(); save(); pushPlayer(); renderSettings(m); });
  $('#cc').oninput = (e) => { s.accent = e.target.value; applyTheme(); save(); pushPlayer(); };
  $('#cc').onchange = () => renderSettings(m);
  [['#ak', 'audiusKey'], ['#jk', 'jamendoId']].forEach(([sel, key]) => {
    const el = $(sel); el.onkeydown = (e) => e.stopPropagation();
    el.oninput = () => { s[key] = el.value.trim(); save(); };
    el.onchange = () => { s[key] = el.value.trim(); save(true); online.items = []; toast('Сохранено'); };
  });
  m.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { s.hotkeys[b.dataset.x] = ''; save(true); renderSettings(m); });
  m.querySelectorAll('[data-k]').forEach(b => b.onclick = () => recordKey(b, m));
  $('#reset').onclick = () => { Object.assign(s, { opacity: 100, miniOpacity: 96, theme: 'midnight', accent: '#e4f222', radius: 12, compact: false, glow: 55, glowReact: 70, glowSpeed: 55, glowMix: false, viz: true }); applyTheme(); save(true); pushPlayer(); render(); };
}
function recordKey(btn, m) {
  btn.textContent = 'Нажмите сочетание…'; btn.classList.add('rec'); recording = true;
  const names = { ' ': 'Space', ArrowUp: 'Up', ArrowDown: 'Down', ArrowLeft: 'Left', ArrowRight: 'Right', Escape: 'Esc', '+': 'Plus' };
  const h = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (['Control', 'Alt', 'Shift', 'Meta'].includes(e.key)) return;
    removeEventListener('keydown', h, true); recording = false;
    if (e.key === 'Escape') return renderSettings(m);
    const mods = [e.ctrlKey && 'Ctrl', e.altKey && 'Alt', e.shiftKey && 'Shift', e.metaKey && 'Super'].filter(Boolean);
    if (!mods.length) { toast('Добавьте Ctrl, Alt, Shift или Win'); return renderSettings(m); }
    const key = names[e.key] || (e.key.length === 1 ? e.key.toUpperCase() : e.key);
    S.settings.hotkeys[btn.dataset.k] = [...mods, key].join('+'); save(true); renderSettings(m);
  };
  addEventListener('keydown', h, true);
}
let recording = false;

// ---------- boot ----------
(async function boot() {
  S = await api.getState();
  document.getElementById('root').innerHTML = `<div class="app">
    <div class="titlebar"><div class="logo"><img src="icon.png" alt="">Xfiy</div><div class="wc"><button data-w="mini" title="Мини-плеер">${I.mini}</button><button data-w="min">${I.min}</button><button data-w="max">${I.max}</button><button data-w="close" class="x">${I.x}</button></div></div>
    <aside class="side"></aside><div class="stage"><div class="glow"><i><b></b></i><i><b></b></i><i><b></b></i><i><b></b></i></div><main class="main"></main></div><footer class="player"><canvas id="viz"></canvas><div class="pc"></div></footer></div>`;
  document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => api.win(b.dataset.w));
  audio.volume = (S.settings.volume ?? 80) / 100;
  applyTheme(); render(); applyGlowVars(); sizeViz(); vizLoop();
  addEventListener('keydown', (e) => {
    if (recording || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); toggle(); }
  });
  let dz;
  addEventListener('dragover', (e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); if (!dz) { dz = document.createElement('div'); dz.className = 'dropzone'; dz.textContent = 'Отпустите, чтобы добавить песни'; document.body.append(dz); } } });
  addEventListener('dragleave', (e) => { if (!e.relatedTarget && dz) { dz.remove(); dz = null; } });
  addEventListener('drop', (e) => { if (dz) { dz.remove(); dz = null; } if (e.dataTransfer.files.length) { e.preventDefault(); addPaths([...e.dataTransfer.files].map(f => api.pathOf(f))); } });
  save(true); // apply hotkeys & opacity on start
})();
