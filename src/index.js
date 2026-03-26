import { app, BrowserWindow, ipcMain } from 'electron';

const createWindow = () => {
  const win = new BrowserWindow({
    width: 350,
    height: 350,
    frame: false,
    transparent: true,
    resizable: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  win.loadFile('src/index.html');
};

app.whenReady().then(createWindow);
ipcMain.handle('close-window',    () => BrowserWindow.getAllWindows()[0]?.close());
ipcMain.handle('minimise-window', () => BrowserWindow.getAllWindows()[0]?.minimize());

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });