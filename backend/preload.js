const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    platform: process.platform,
    closeApp: () => ipcRenderer.invoke('close-app'),
    minimizeWindow: () => ipcRenderer.invoke('minimize-window'),
    toggleMaximize: () => ipcRenderer.invoke('toggle-maximize'),
    toggleAlwaysOnTop: (flag) => ipcRenderer.invoke('toggle-always-on-top', flag),
    getWindowBounds: () => ipcRenderer.invoke('get-window-bounds'),
    setWindowBounds: (bounds) => ipcRenderer.invoke('set-window-bounds', bounds),
    setMinSize: (width, height) => ipcRenderer.invoke('set-min-size', width, height),
    setResizable: (flag) => ipcRenderer.invoke('set-resizable', flag)
});
