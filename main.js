const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: 'WhiteBoard',
    transparent: true,
    backgroundColor: '#00000000',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, '..', 'www', 'index.html'));
}

ipcMain.on('win:set-always-on-top', (event, flag) => {
  if (mainWindow) {
    mainWindow.setAlwaysOnTop(!!flag, 'screen-saver');
  }
});

ipcMain.on('win:set-overlay-mode', (event, flag) => {
  if (mainWindow) {
    mainWindow.setAlwaysOnTop(!!flag, 'screen-saver');
  }
});

ipcMain.handle('win:save-video', async (event, uint8Array, defaultName) => {
  if (!mainWindow) return { saved: false };
  const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, {
    title: 'Save WhiteBoard Video',
    defaultPath: path.join(app.getPath('videos'), defaultName || 'whiteboard_recording.webm'),
    filters: [
      { name: 'Video Files', extensions: ['webm', 'mp4'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });
  if (canceled || !filePath) return { saved: false };
  fs.writeFileSync(filePath, Buffer.from(uint8Array));
  return { saved: true, path: filePath };
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
