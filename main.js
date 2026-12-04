const { app, BrowserWindow } = require('electron');

app.whenReady().then(() => {
    const win = new BrowserWindow({
        width: 1280,
        height: 800,
        autoHideMenuBar: true
    });

    win.loadURL('https://aramgpt.is-an.ai');
});

app.on('window-all-closed', () => {
    app.quit();
});
