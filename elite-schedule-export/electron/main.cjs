const { app, BrowserWindow } = require('electron');
const path = require('path');
const isDev = process.env.NODE_ENV === 'development';

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.cjs'),
            nodeIntegration: false,
            contextIsolation: true,
        },
        title: "Elite Schedule",
        icon: path.join(__dirname, '../public/favicon.ico') // Ensure icon exists
    });

    if (isDev) {
        mainWindow.loadURL('http://localhost:5173');
        mainWindow.webContents.openDevTools();
    } else {
        // In production, load the built index.html
        mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
    }
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

// IPC for Mini Mode
const { ipcMain } = require('electron');

ipcMain.on('mini-mode', (event, isMini) => {
    const win = BrowserWindow.getFocusedWindow();
    if (!win) return;

    if (isMini) {
        win.setSize(300, 300);
        win.setAlwaysOnTop(true); // 'screen-saver' can be buggy on some Windows versions
    } else {
        win.setSize(1200, 800);
        win.setAlwaysOnTop(false);
        win.center();
    }
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
