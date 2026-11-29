const { app, BrowserWindow, ipcMain, dialog, globalShortcut, screen, protocol, net } = require('electron');
const { Readable } = require('stream');
const path = require('path');
const fs = require('fs');

// ---- Portable storage: everything lives next to the .exe in /XfiyData ----
const base = process.env.PORTABLE_EXECUTABLE_DIR || (app.isPackaged ? path.dirname(process.execPath) : __dirname);
const dataDir = path.join(base, 'XfiyData');
fs.mkdirSync(dataDir, { recursive: true });
app.setPath('userData', path.join(dataDir, 'profile'));
const file = path.join(dataDir, 'xfiy.json');

// Custom protocol: serves local audio with CORS + Range (needed for seeking and the visualizer/equalizer)
protocol.registerSchemesAsPrivileged([{ scheme: 'xfiy', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }]);
const MIME = { mp3: 'audio/mpeg', flac: 'audio/flac', wav: 'audio/wav', ogg: 'audio/ogg', opus: 'audio/ogg', m4a: 'audio/mp4', aac: 'audio/aac', webm: 'audio/webm' };
async function serveRemote(req) {
  try {
    const u = decodeURIComponent(new URL(req.url).pathname.slice(1));
    if (!/^https:\/\//.test(u)) return new Response('bad url', { status: 400 });
    const h = {}; const rg = req.headers.get('range'); if (rg) h.range = rg;
    const r = await net.fetch(u, { headers: h });
    const headers = new Headers();
    ['content-type', 'content-length', 'content-range', 'accept-ranges'].forEach(k => { const v = r.headers.get(k); if (v) headers.set(k, v); });
    headers.set('Access-Control-Allow-Origin', '*'); if (!headers.has('accept-ranges')) headers.set('Accept-Ranges', 'bytes');
    return new Response(r.body, { status: r.status, headers });
  } catch { return new Response('fetch failed', { status: 502 }); }
}
function serveLocal(req) {
  if (new URL(req.url).hostname === 'r') return serveRemote(req);
  try {
    const p = decodeURIComponent(new URL(req.url).pathname.slice(1));
    const size = fs.statSync(p).size;
    let start = 0, end = size - 1, status = 200;
    const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
    if (m && (m[1] || m[2])) {
      status = 206;
      if (m[1] === '') { start = Math.max(0, size - +m[2]); }
      else { start = +m[1]; if (m[2] !== '') end = Math.min(+m[2], size - 1); }
    }
    const headers = { 'Content-Type': MIME[path.extname(p).slice(1).toLowerCase()] || 'audio/mpeg', 'Accept-Ranges': 'bytes',
      'Content-Length': String(end - start + 1), 'Access-Control-Allow-Origin': '*' };
    if (status === 206) headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
    return new Response(Readable.toWeb(fs.createReadStream(p, { start, end })), { status, headers });
  } catch { return new Response('not found', { status: 404 }); }
}

const defaults = {
  tracks: [],
  playlists: [],
  settings: {
    opacity: 100, miniOpacity: 96, theme: 'midnight', accent: '#e4f222', radius: 12, compact: false, glow: 55, glowReact: 70, glowSpeed: 55, glowMix: false, viz: true,
    eq: [0, 0, 0, 0, 0], volume: 80, audiusKey: '', jamendoId: '', onlineSrc: 'audius',
    miniOnTop: true, hideMainOnMini: false,
    hotkeys: { mini: 'Alt+M', toggle: 'Alt+X', playPause: 'Alt+Space', next: 'Alt+Right', prev: 'Alt+Left' }
  }
};
function load() {
  try {
    const d = JSON.parse(fs.readFileSync(file, 'utf8'));
    return {
      ...defaults, ...d,
      settings: { ...defaults.settings, ...d.settings, hotkeys: { ...defaults.settings.hotkeys, ...(d.settings || {}).hotkeys } }
    };
  } catch { return structuredClone(defaults); }
}
let state = load();
let main, mini, lastPlayer = null;

function createWindows() {
  main = new BrowserWindow({
    width: 1120, height: 720, minWidth: 860, minHeight: 560,
    frame: false, backgroundColor: '#08090a', show: false, icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: false, backgroundThrottling: false }
  });
  main.loadFile('renderer/index.html');
  main.once('ready-to-show', () => main.show());
  main.on('closed', () => app.quit());

  mini = new BrowserWindow({
    width: 400, height: 176, frame: false, transparent: true, resizable: false, show: false,
    skipTaskbar: true, hasShadow: false, icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: false, backgroundThrottling: false }
  });
  mini.loadFile('renderer/mini.html');
  mini.on('close', (e) => { if (main && !main.isDestroyed()) { e.preventDefault(); mini.hide(); if (state.settings.hideMainOnMini) { main.show(); main.focus(); } } });

  const wa = screen.getPrimaryDisplay().workArea;
  mini.setPosition(wa.x + wa.width - 420, wa.y + wa.height - 196);
}

function toggleMini() {
  if (mini.isVisible()) {
    mini.hide();
    if (state.settings.hideMainOnMini) { main.show(); main.focus(); }
  } else {
    mini.show();
    if (state.settings.hideMainOnMini) main.hide();
  }
}
function toggleMain() {
  if (main.isVisible() && main.isFocused()) main.hide();
  else { if (main.isMinimized()) main.restore(); main.show(); main.focus(); }
}
const sendCmd = (c, v) => main && main.webContents.send('cmd', c, v);

function registerHotkeys() {
  globalShortcut.unregisterAll();
  const h = state.settings.hotkeys, failed = [];
  const actions = {
    mini: toggleMini, toggle: toggleMain,
    playPause: () => sendCmd('playpause'), next: () => sendCmd('next'), prev: () => sendCmd('prev')
  };
  for (const k of Object.keys(actions)) {
    if (!h[k]) continue;
    try { if (!globalShortcut.register(h[k], actions[k])) failed.push(k); } catch { failed.push(k); }
  }
  return failed;
}
function applySettings() {
  const s = state.settings;
  main.setOpacity(Math.min(1, Math.max(0.3, s.opacity / 100)));
  mini.setOpacity(Math.min(1, Math.max(0.3, s.miniOpacity / 100)));
  mini.setAlwaysOnTop(!!s.miniOnTop, 'floating');
  return registerHotkeys();
}

const API_HOSTS = ['api.jamendo.com', 'api.audius.co'];
ipcMain.handle('http:json', async (_, url, headers) => {
  const u = new URL(url);
  if (u.protocol !== 'https:' || !API_HOSTS.includes(u.hostname)) throw new Error('blocked host');
  const r = await net.fetch(url, { headers: headers || {} });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
});
ipcMain.handle('state:get', () => state);
ipcMain.handle('state:save', (_, s) => {
  state = s;
  try { fs.writeFileSync(file, JSON.stringify(s)); } catch (e) { console.error(e); }
  return applySettings();
});
ipcMain.handle('files:pick', async () => {
  const r = await dialog.showOpenDialog(main, {
    properties: ['openFile', 'multiSelections'],
    filters: [{ name: 'Audio', extensions: ['mp3', 'flac', 'wav', 'ogg', 'm4a', 'aac', 'opus', 'webm'] }]
  });
  return r.canceled ? [] : r.filePaths;
});
ipcMain.on('player:state', (_, s) => { lastPlayer = s; if (mini && mini.isVisible()) mini.webContents.send('player:state', s); });
ipcMain.on('viz', (_, v) => { if (mini && mini.isVisible()) mini.webContents.send('viz', v); });
ipcMain.handle('player:get', () => lastPlayer);
ipcMain.on('cmd', (_, c, v) => sendCmd(c, v));
ipcMain.on('win', (e, a) => {
  const w = BrowserWindow.fromWebContents(e.sender);
  if (a === 'min') w.minimize();
  else if (a === 'max') w.isMaximized() ? w.unmaximize() : w.maximize();
  else if (a === 'close') w.close();
  else if (a === 'mini') toggleMini();
  else if (a === 'main') { main.show(); main.focus(); }
});

app.whenReady().then(() => { protocol.handle('xfiy', serveLocal); createWindows(); applySettings(); });
app.on('will-quit', () => globalShortcut.unregisterAll());
app.on('window-all-closed', () => app.quit());
