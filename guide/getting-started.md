# 快速开始

## 安装

从 [下载页](/download) 获取适合你系统的安装包：

- **macOS** — `.dmg`
- **Windows** — `.msi`
- **Linux** — `.AppImage` / `.deb`

## 第一次使用

1. 打开应用，点击左侧 **Channel Editor**
2. 选择设备模板（如 Baofeng UV-5R），或直接导入 CHIRP CSV 文件
3. 编辑频道列表
4. 连接设备到串口，前往 **Device Manager** 执行 **备份并写入**

## 串口写频前置条件

- Windows：安装 CH340/PL2303 驱动
- macOS/Linux：通常即插即用
- 使用 **Device Manager → 诊断向导** 检查驱动状态

## BLE 写频（小米对讲机 / 极蜂 A108Plus）

1. 打开 **Device Manager → BLE 扫描**
2. 选择设备并连接
3. 读取当前配置后编辑，再写入

::: warning
BLE 写频当前处于 beta 阶段，首次使用请在有串口备份的情况下进行。
:::
