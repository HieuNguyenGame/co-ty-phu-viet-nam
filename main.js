const { app, BrowserWindow, dialog } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');

let win;

function createWindow() {
    // Tạo cửa sổ game FULL HD
    win = new BrowserWindow({
        width: 1920,   // <-- Đã sửa thành Full HD
        height: 1080,  // <-- Đã sửa thành Full HD
        title: "Cờ Tỷ Phú Việt Nam",
        icon: path.join(__dirname, 'icon.ico'),
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    // Tự động phóng to toàn màn hình lúc mở lên cho sướng
    win.maximize(); 
    
    // Ẩn thanh menu
    win.setMenuBarVisibility(false);

    win.loadFile('index.html');

    if (app.isPackaged) {
        autoUpdater.checkForUpdatesAndNotify();
    }
}

autoUpdater.on('update-downloaded', (info) => {
    const dialogOpts = {
        type: 'info',
        buttons: ['Cập nhật ngay', 'Để sau'],
        title: 'Có bản cập nhật mới!',
        message: `Phiên bản mới ${info.version} đã sẵn sàng.`,
        detail: 'Game sẽ tự khởi động lại để cài đặt bản mới.'
    };

    dialog.showMessageBox(dialogOpts).then((returnValue) => {
        if (returnValue.response === 0) {
            autoUpdater.quitAndInstall();
        }
    });
});

autoUpdater.on('error', (message) => {
    console.error('Lỗi update:', message);
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});