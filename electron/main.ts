import { app, BrowserWindow, screen, Tray, Menu, ipcMain } from "electron";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

ipcMain.handle("get-screen-size", () => {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  return { width, height };
});

const require = createRequire(import.meta.url);

import type Win32KeyboardHook from "@lysyyds/win32-mouse-keyboard-hook";
const win32KeyboardHook: typeof Win32KeyboardHook = require("@lysyyds/win32-mouse-keyboard-hook");

const __dirname = path.dirname(fileURLToPath(import.meta.url));

process.env.APP_ROOT = path.join(__dirname, "..");

export const VITE_DEV_SERVER_URL = process.env["VITE_DEV_SERVER_URL"];
export const MAIN_DIST = path.join(process.env.APP_ROOT, "dist-electron");
export const RENDERER_DIST = path.join(process.env.APP_ROOT, "dist");

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL
  ? path.join(process.env.APP_ROOT, "public")
  : RENDERER_DIST;

const BASE_W = 306;
const BASE_H = 277;
let currentScale = 1.25;
let win: BrowserWindow | null = null;
let tray: Tray | null = null;

function applyWindowScale(scale: number) {
  currentScale = scale;
  if (!win) return;
  const { width: sw, height: sh } = screen.getPrimaryDisplay().workAreaSize;
  const w = Math.round(BASE_W * scale);
  const h = Math.round(BASE_H * scale);
  const [oldX, oldY] = win.getPosition();
  const [oldW, oldH] = win.getSize();
  const newX = Math.max(0, Math.min(sw - w, oldX + oldW - w));
  const newY = Math.max(0, Math.min(sh - h, oldY + oldH - h));
  win.setResizable(true);
  win.setSize(w, h);
  win.setPosition(newX, newY);
  win.setResizable(false);
}

function sendConfig(channel: string, payload: unknown) {
  win?.webContents.send(channel, payload);
}

function createHook() {
  win32KeyboardHook.on("key", (eventType, keyCode) => {
    win?.webContents.send("global-keyboard-hook-event", eventType, keyCode);
  });
  win32KeyboardHook.on("mouse", (eventType, x, y) => {
    win?.webContents.send("global-mouse-hook-event", eventType, x, y);
  });
  (win32KeyboardHook.start as (cb?: () => void) => void)(() => {});
}

function createWindow() {
  const initW = Math.round(BASE_W * currentScale);
  const initH = Math.round(BASE_H * currentScale);
  win = new BrowserWindow({
    width: initW,
    height: initH,
    skipTaskbar: true,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    movable: true,
    hasShadow: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.mjs"),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  win.setPosition(width - initW, height - initH);

  win.webContents.on("did-finish-load", () => {
    win?.webContents.send("main-process-message", new Date().toLocaleString());
  });

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL);
  } else {
    win.loadFile(path.join(RENDERER_DIST, "index.html"));
  }
}

function createTray() {
  const icon = path.join(process.env.VITE_PUBLIC, "Chiikawa.png");
  tray = new Tray(icon);
  const contextMenu = Menu.buildFromTemplate([
    {
      label: "切换角色",
      submenu: [
        {
          label: "吉伊 (Chii)",
          type: "radio",
          checked: true,
          click: () => sendConfig("change-charator", "chii"),
        },
        {
          label: "小八 (Hachiware)",
          type: "radio",
          click: () => sendConfig("change-charator", "hachiware"),
        },
        {
          label: "乌萨奇 (Usagi)",
          type: "radio",
          click: () => sendConfig("change-charator", "usagi"),
        },
        {
          label: "BongoCat",
          type: "radio",
          click: () => sendConfig("change-charator", "BongoCat"),
        },
      ],
    },
    {
      label: "键盘样式",
      submenu: [
        {
          label: "定制萌系全键盘 (61键)",
          type: "radio",
          checked: true,
          click: () => sendConfig("change-kb-mode", "full"),
        },
        {
          label: "原版迷你垫 (8键全映射)",
          type: "radio",
          click: () => sendConfig("change-kb-mode", "mini"),
        },
      ],
    },
    {
      label: "人物表情",
      submenu: [
        {
          label: "打字自动互动表情",
          type: "checkbox",
          checked: true,
          click: (item) => sendConfig("change-auto-exp", item.checked),
        },
        { type: "separator" },
        {
          label: "基础表情",
          type: "radio",
          checked: true,
          click: () => sendConfig("change-expression", "expression1"),
        },
        {
          label: "可爱表情 1",
          type: "radio",
          click: () => sendConfig("change-expression", "expression2"),
        },
        {
          label: "可爱表情 2",
          type: "radio",
          click: () => sendConfig("change-expression", "expression3"),
        },
        {
          label: "可爱表情 3",
          type: "radio",
          click: () => sendConfig("change-expression", "expression4"),
        },
      ],
    },
    {
      label: "按键气泡提示",
      type: "checkbox",
      checked: true,
      click: (item) => sendConfig("change-hud", item.checked),
    },
    {
      label: "窗口大小",
      submenu: [
        { label: "标准 (100%)", type: "radio", click: () => applyWindowScale(1.0) },
        { label: "舒适 (125%)", type: "radio", checked: true, click: () => applyWindowScale(1.25) },
        { label: "大图 (150%)", type: "radio", click: () => applyWindowScale(1.5) },
      ],
    },
    { type: "separator" },
    { label: "退出", click: () => app.quit() },
  ]);
  tray.setToolTip("Chiikawa Pets 全键盘定制版");
  tray.setContextMenu(contextMenu);
}

app.on("before-quit", () => {
  try {
    win32KeyboardHook.stop();
  } catch {
    // ignore native hook shutdown errors
  }
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
    win = null;
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

app.whenReady().then(() => {
  createWindow();
  createTray();
  createHook();
});
