const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 500,
        height: 700,
        resizable: true,
        backgroundColor: '#0f172a', // Matches the app background to prevent white flashing
        title: "Monster BigInt Calculator",
        icon: path.join(__dirname, 'icon.png'), // Optional
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    // Remove the default top menu bar for a cleaner look
    win.setMenuBarVisibility(false);

    win.loadFile('index.html');
    //win.webContents.openDevTools();
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});