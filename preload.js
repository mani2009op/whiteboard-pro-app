const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  setAlwaysOnTop: (flag) => ipcRenderer.send('win:set-always-on-top', flag),
  setOverlayMode: (flag) => ipcRenderer.send('win:set-overlay-mode', flag),
  setClickThrough: (flag) => ipcRenderer.send('win:set-click-through', flag),
  saveVideo: (uint8Array, defaultName) => ipcRenderer.invoke('win:save-video', uint8Array, defaultName)
});
