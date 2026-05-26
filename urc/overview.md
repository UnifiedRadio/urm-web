# URC 格式概述

**URC（Unified Radio Configuration）v1** 是 OpenRadio 定义的开放频道配置格式，使用 MIT 授权，任何工具均可自由使用。

## 设计目标

- **人类可读**：YAML 或 JSON，可直接用文本编辑器查看
- **设备无关**：同一个 `.urc.yaml` 文件可写入不同品牌的对讲机
- **可校验**：附带 JSON Schema，支持自动化校验
- **可扩展**：通过 `mode` 字段区分模拟 FM / DMR / C4FM / D-Star

## 简单示例

```yaml
urc_version: "1.0"
id: "abc123"
name: "户外活动配置"
owner_type: personal
compliance_mode: false
channels:
  - id: "ch1"
    name: "呼叫频道"
    mode: analog_fm
    rx_freq_mhz: 145.500
    tx_freq_mhz: 145.500
    power: high
    bandwidth: narrow
    tags: [simplex]
    analog:
      tone_type: none
      scan: true
devices:
  - model: baofeng_uv5r
    transport: serial
    adapter: chirp
```

## Schema 地址

```
urc-schema/schema/urc-v1.json
```

参见 [Schema 参考](/urc/schema) 了解全部字段。
