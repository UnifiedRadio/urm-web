# 架构概览

## 子项目

| 项目 | 许可 | 说明 |
|---|---|---|
| `urc-schema` | MIT | URC-v1 JSON Schema + 示例 + 校验脚本 |
| `urm-app` | GPL-3.0 | 主应用（Vue 3 + Tauri + Rust workspace） |
| `urm-adapter-chirp` | GPL-3.0 | CHIRP 桥接适配器 |
| `urm-adapter-qdmr` | GPL-3.0 | qDMR 桥接适配器 |
| `urm-cloud` | 私有 | Supabase 后端（Auth / RLS / Edge Functions） |
| `urm-web` | Apache-2.0 / CC BY | 本站 |

## 核心抽象：RadioAdapter

```rust
#[async_trait]
pub trait RadioAdapter: Send + Sync {
    fn name(&self) -> &str;
    fn supported_models(&self) -> Vec<DeviceModel>;
    async fn read(&self, transport: &Transport) -> Result<UrcProfile, AdapterError>;
    async fn write(&self, transport: &Transport, profile: &UrcProfile) -> Result<WriteReport, AdapterError>;
    async fn backup(&self, transport: &Transport) -> Result<BackupImage, AdapterError>;
    async fn dry_run(&self, transport: &Transport, profile: &UrcProfile) -> Result<DryRunReport, AdapterError>;
}
```

实现此 trait 即可接入任何设备，无需修改核心。

## 写频管道

```
dry-run 校验 → 备份设备原始镜像 → 写入 → 可回滚到任意历史备份
```

## 前端架构

- Vue 3 + Composition API + Pinia
- Tauri v2 IPC（`invoke` 调用 Rust 命令）
- Supabase JS Client（Auth + Database）

## 参见

- [Adapter 开发](/dev/adapter)
- [云端 API](/dev/cloud-api)
