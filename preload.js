const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('api', {
  getState: () => ipcRenderer.invoke('state:get'),
  save: (s) => ipcRenderer.invoke('state:save', s),
  pickFiles: () => ipcRenderer.invoke('files:pick'),
  pathOf: (f) => webUtils.getPathForFile(f),
  jsonGet: (u, h) => ipcRenderer.invoke('http:json', u, h),
  toRemote: (u) => 'xfiy://r/' + encodeURIComponent(u),
  toUrl: (p) => 'xfiy://f/' + encodeURIComponent(p),
  pushPlayer: (s) => ipcRenderer.send('player:state', s),
  pushViz: (v) => ipcRenderer.send('viz', v),
  onViz: (cb) => ipcRenderer.on('viz', (_, v) => cb(v)),
  getPlayer: () => ipcRenderer.invoke('player:get'),
  onPlayer: (cb) => ipcRenderer.on('player:state', (_, s) => cb(s)),
  onCmd: (cb) => ipcRenderer.on('cmd', (_, c, v) => cb(c, v)),
  cmd: (c, v) => ipcRenderer.send('cmd', c, v),
  win: (a) => ipcRenderer.send('win', a)
});
