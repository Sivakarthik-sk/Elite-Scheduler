const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
    // Expose version info or safe IPC methods here
    versions: {
        node: process.versions.node,
        chrome: process.versions.chrome,
        electron: process.versions.electron,
    },
    // Example: platform check
    isDesktop: true,
    setMiniMode: (isMini) => ipcRenderer.send('mini-mode', isMini)
});
