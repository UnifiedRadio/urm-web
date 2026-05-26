---
layout: home

hero:
  name: OpenRadio
  text: 统一无线电写频管理
  tagline: 一个应用管理所有对讲机配置，支持模拟/DMR、串口/BLE、桌面/移动。
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 下载
      link: /download
    - theme: alt
      text: GitHub
      link: https://github.com/openradio/openradio

features:
  - icon: 📡
    title: 多设备支持
    details: 宝峰、小米、极蜂、TYT、AnyTone 等主流机型，通过 CHIRP、qDMR、BLE 协议读写频道。

  - icon: 🔒
    title: 安全写频
    details: dry-run 校验 → 自动备份 → 写入三步管道，保留可回滚的设备镜像。

  - icon: 🌐
    title: 云端协作
    details: 登录后可同步配置、分享频道包、创建团队活动，支持离线容灾本地缓存。

  - icon: ⛰️
    title: Risk Pack
    details: 为户外活动附加安全信息：天气预报、官方链接、确认清单、AI 风险摘要。

  - icon: 📋
    title: URC 开放格式
    details: URC-v1 是 MIT 授权的 JSON Schema，任何工具都可以读写，不锁定平台。

  - icon: 🔧
    title: 可扩展
    details: RadioAdapter trait 让你在 Rust 中用 100 行接入新设备，无需修改核心。
---
