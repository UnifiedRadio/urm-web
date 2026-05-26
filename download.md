# 下载

::: info
OpenRadio 正在积极开发中，当前为 pre-release 版本。
:::

## 桌面版

前往 [GitHub Releases](https://github.com/openradio/openradio/releases) 下载最新版本。

| 平台 | 文件 |
|---|---|
| macOS (Apple Silicon / Intel) | `.dmg` |
| Windows 10/11 | `.msi` |
| Linux (x86_64) | `.AppImage` / `.deb` |

## 从源码构建

```bash
git clone https://github.com/openradio/openradio
cd openradio/urm-app
npm install
npm run tauri:build
```

前置条件：Node.js 20+、Rust 1.75+、Tauri CLI 2.x。

## 串口驱动

| 芯片 | 常见设备 | 驱动 |
|---|---|---|
| CH340 | 国产廉价数据线 | [官方](http://www.wch.cn/downloads/CH341SER_EXE.html) |
| CP2102 | 大多数编程线 | 系统自带 / [Silicon Labs](https://www.silabs.com/developers/usb-to-uart-bridge-vcp-drivers) |
| PL2303 | 旧款数据线 | 注意区分正品/仿冒，仿冒版在 macOS 12+ 无法使用 |
