const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');

const isDev = process.env.NODE_ENV === 'development' || 
             !app.isPackaged || 
             process.resourcesPath.includes('node_modules');
const isMacOS = process.platform === 'darwin';

app.commandLine.appendSwitch('--in-process-gpu');
app.commandLine.appendSwitch('--ignore-gpu-blacklist');
app.commandLine.appendSwitch('--enable-logging');
app.commandLine.appendSwitch('--no-sandbox');

let mainWindow = null;

function createMainWindow() {
    console.log("Creating main window...");
    console.log("isDev:", isDev);
    console.log("__dirname:", __dirname);
    
    mainWindow = new BrowserWindow({
        title: 'Transparent Text',
        width: 600,
        height: 400,
        minWidth: 300,
        minHeight: 200,
        transparent: true,
        frame: false,
        show: true,
        alwaysOnTop: true,
        resizable: true,
        hasShadow: false,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            enableRemoteModule: false,
            webSecurity: false,
            preload: path.join(__dirname, 'preload.js')
        }
    });
    
    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
        mainWindow.center();
        mainWindow.focus();
        console.log('Window is now visible');
        console.log('Window position:', mainWindow.getBounds());
    });
    
    mainWindow.on('close', () => {
        console.log('Window closing...');
        mainWindow = null;
    });

    let reactPath;
    if (isDev) {
        reactPath = path.join(__dirname, '../frontend/build/index.html');
    } else {
        reactPath = path.join(process.resourcesPath, 'react-build/index.html');
    }
    
    console.log("isDev:", isDev);
    console.log("__dirname:", __dirname);
    console.log("process.resourcesPath:", process.resourcesPath);
    console.log("Trying to load React from:", reactPath);
    
    if (fs.existsSync(reactPath)) {
        console.log("React file exists, loading...");
        mainWindow.loadFile(reactPath);
    } else {
        console.error("React file NOT found at:", reactPath);
        const altPath1 = path.join(__dirname, 'react-build/index.html');
        const altPath2 = path.join(__dirname, '../react-build/index.html');
        const altPath3 = path.join(process.resourcesPath, '../react-build/index.html');
        
        if (fs.existsSync(altPath1)) {
            console.log("Found at alternative path 1");
            mainWindow.loadFile(altPath1);
        } else if (fs.existsSync(altPath2)) {
            console.log("Found at alternative path 2"); 
            mainWindow.loadFile(altPath2);
        } else if (fs.existsSync(altPath3)) {
            console.log("Found at alternative path 3");
            mainWindow.loadFile(altPath3);
        } else {
            console.error("React build not found in any expected location!");
            mainWindow.loadURL('data:text/html,<h1>Error: React build not found</h1><p>Check console for details</p>');
        }
    }

    mainWindow.webContents.on('did-start-loading', () => {
        console.log('Page started loading');
    });
    
    mainWindow.webContents.on('did-finish-load', () => {
        console.log('Page finished loading');
    });
    
    mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
        console.error('Page failed to load:', errorCode, errorDescription, validatedURL);
    });

    mainWindow.webContents.on('before-input-event', (event, input) => {
        if (input.key === 'F12' || 
            (input.control && input.shift && input.key.toLowerCase() === 'i')) {
            mainWindow.webContents.toggleDevTools();
        }
    });
}

app.whenReady().then(() => {
    createMainWindow();
    setupIpcHandlers();
    Menu.setApplicationMenu(null);
});

function setupIpcHandlers() {
    ipcMain.handle('close-app', () => {
        app.quit();
    });

    ipcMain.handle('set-min-size', (event, width, height) => {
        if (mainWindow) {
            mainWindow.setMinimumSize(width, height);
            return true;
        }
        return false;
    });

    ipcMain.handle('set-resizable', (event, flag) => {
        if (mainWindow) {
            mainWindow.setResizable(!!flag);
            return true;
        }
        return false;
    });

    ipcMain.handle('minimize-window', () => {
        if (mainWindow) {
            mainWindow.minimize();
            return true;
        }
        return false;
    });

    ipcMain.handle('toggle-maximize', () => {
        if (mainWindow) {
            if (mainWindow.isMaximized()) {
                mainWindow.unmaximize();
            } else {
                mainWindow.maximize();
            }
            return true;
        }
        return false;
    });

    ipcMain.handle('toggle-always-on-top', (event, flag) => {
        if (mainWindow) {
            mainWindow.setAlwaysOnTop(flag);
            return flag;
        }
        return false;
    });

    ipcMain.handle('get-window-bounds', () => {
        if (mainWindow) {
            return mainWindow.getBounds();
        }
        return null;
    });

    ipcMain.handle('set-window-bounds', (event, bounds) => {
        if (mainWindow) {
            mainWindow.setBounds(bounds);
            return true;
        }
        return false;
    });
}

app.on('window-all-closed', () => {
    if (!isMacOS) {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createMainWindow();
    }
});
