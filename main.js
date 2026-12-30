const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

function createWindow() {
  const win = new BrowserWindow({
    width: 1180,
    height: 800,
    minWidth: 840,
    minHeight: 660,
    frame: false,
    backgroundColor: '#11130f',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile('index.html');
}

ipcMain.on('window:minimize', (event) => {
  BrowserWindow.fromWebContents(event.sender)?.minimize();
});

ipcMain.on('window:close', (event) => {
  BrowserWindow.fromWebContents(event.sender)?.close();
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

ipcMain.handle('launch-game', async (event, config) => {
  if (!config || typeof config !== 'object') {
    throw new Error('Launch settings are missing.');
  }

  const {
    javaPath = 'java',
    gameDir = '',
    version = '1.20.1',
    profileName = 'Default',
    maxMemory = '2G',
    minMemory = '1G',
    jarPath = ''
  } = config;

  if (typeof gameDir !== 'string' || !gameDir.trim()) {
    throw new Error('Game directory is required.');
  }

  const resolvedGameDir = path.resolve(gameDir.trim());
  const minecraftJar = jarPath
    ? path.resolve(resolvedGameDir, jarPath)
    : path.join(resolvedGameDir, 'versions', version, `${version}.jar`);

  const args = [
    `-Xmx${maxMemory}`,
    `-Xms${minMemory}`,
    '-Duser.language=en',
    '-cp',
    minecraftJar,
    'net.minecraft.client.main.Main'
  ];

  const child = spawn(javaPath || 'java', args, {
    cwd: resolvedGameDir,
    stdio: 'inherit',
    shell: false,
    windowsHide: true
  });

  await new Promise((resolve, reject) => {
    child.once('spawn', resolve);
    child.once('error', reject);
  });

  return {
    pid: child.pid,
    profileName,
    version
  };
});
