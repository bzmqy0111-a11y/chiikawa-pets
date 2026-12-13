# 🐱 Chiikawa Pets（全键盘定制增强版）

基于 [meiguiyisenluo/chiikawa-pets](https://github.com/meiguiyisenluo/chiikawa-pets) 二次开发改进的 Windows 桌面宠物，使用 Electron + Vite + PixiJS + Live2D + C++ 全局键鼠钩子构建，支持 **吉伊 / 小八 / 乌萨奇 / BongoCat** 四个角色。

## ✨ 本次改进内容 (v0.2.0)

- **专属萌系 61 键全键盘定制设计**
  - **吉伊 (Chii) · 草莓奶油风**：草莓粉圆角桌垫 + 樱花粉立体机身 + 奶油白布丁键帽 + 空格键小爱心印记
  - **小八 (Hachiware) · 晴空海盐风**：晴空蓝圆角桌垫 + 海盐蓝立体机身 + 纯白布丁键帽 + 空格键小星星印记
  - **乌萨奇 (Usagi) · 奶油布丁风**：奶油黄圆角桌垫 + 焦糖黄立体机身 + 米白布丁键帽 + 空格键小闪光印记
  - 托盘支持一键切换 **定制全键盘 (61键)** / **原版迷你垫 (8键全映射)**
- **精准动态圆润小爪**
  - 根据每个角色的线条色与毛色实时绘制手绘风小爪，按下任意键时精准拍打对应键帽，多键同时按下无爪子重影
- **补全 BongoCat 全按键支持**
  - 修复主键盘数字 `0–9`、左右 `Shift / Ctrl / Alt` 失效问题，补全标点、功能键、方向键与小键盘映射
- **解锁内置 Live2D 人物表情 + 互动反应**
  - 支持托盘手动切换角色内置 Live2D 表情（吉伊 4 种、小八 4 种、乌萨奇 2 种）
  - 新增「打字自动互动表情」，连击打字或按 `Enter` / `Esc` 时随机触发可爱小表情
- **体验与交互优化**
  - 右上角新增随角色配色的实时按键气泡提示（支持组合键显示，可在托盘开关）
  - 托盘新增窗口大小调节（`100%` / `125%` / `150%`），Live2D 与键盘同步无损缩放
  - 支持按住人物、桌垫或键盘任意位置自由拖动
- **100% 离线可用**
  - 内置 `live2dcubismcore`、`live2d`、`pixi.js`、`pixi-live2d-display` 运行库至 `public/vendor/`，不再依赖外部 CDN，断网环境也能稳定显示角色

## 📥 下载与使用

1. 前往本仓库右侧 **Releases** 下载最新压缩包并解压（绿色免安装）。
2. 双击运行 `Chiikawa Pets.exe`，桌宠将出现在屏幕右下角。
3. 右键任务栏右下角托盘图标，即可切换角色、键盘样式、表情、按键气泡与窗口大小。

## 🛠️ 本地开发与构建

```bash
npm install
npm run dev
npm run build
```

## 🙏 致谢与版权声明 (Credits)

本项目基于以下开源项目与创作素材二次改进，衷心感谢原作者的开源分享：

- **原项目**：[meiguiyisenluo/chiikawa-pets](https://github.com/meiguiyisenluo/chiikawa-pets) — 作者 **YiSen Luo（罗亦森）**（MIT License）
- **C++ 全局键鼠钩子库**：[meiguiyisenluo/win32-mouse-keyboard-hook](https://github.com/meiguiyisenluo/win32-mouse-keyboard-hook)（`@lysyyds/win32-mouse-keyboard-hook`，MIT License）
- **BongoCat UI 参考**：[ayangweb/BongoCat](https://github.com/ayangweb/BongoCat)
- **Chiikawa 模型素材来源**：Bilibili [中二的崔风机](https://space.bilibili.com/394733784)

> 所有角色形象与美术素材版权归原作者所有，本项目遵循原仓库 **MIT License**，仅供个人学习与非商业交流使用。
