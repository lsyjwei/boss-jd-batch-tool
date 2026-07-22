# STATUS — 多平台 JD 手动采集工具

**最后更新**：2026-07-22  
**当前阶段**：building（M7a 多平台扩展）

## 当前交付（v0.3）

- Chrome 扩展：`extension/` — **壳 + extractors**（boss / zhilian / 51job / liepin）
- 统一导出 JSON：含 `platform` 字段
- CLI：`import-extension` / `import-all` 读取 `platform` → `source_type=extension-{platform}`
- 下游：导出 JSON 可交 Career Transition Kit `import_jobs.py`（本仓不改 Kit）

## 用户使用（推荐）

1. 加载扩展 → 四站任一详情页「＋ 收集 JD」→ 弹窗「批量导出」
2. 本仓：存 `input/inbox/` → `python -m boss_jd_batch import-all`  
   或 Kit：按 intake-guide 导入 `import_jobs.py`
3. `@output/manifest.json`（本仓）或 Kit jobs-seed

## 合规

仅用户已打开页收集；不爬登录墙、不调未授权 API。

## 里程碑

| Milestone | 状态 |
|-----------|------|
| M1 HTML | done |
| M3 inbox | done |
| M4 ship | done |
| M5 扩展收集模式（BOSS） | done |
| **M7a 多平台壳+extractors** | **building → 待手动验** |
| M2 截图 OCR | deferred |

## 手动验收（不做真实站 E2E）

1. `chrome://extensions` 加载 `extension/`，确认 matches 含四站
2. 打开任一站详情页 → 见「＋ 收集 JD」→ 导出 JSON 含 `platform`
3. 可选：用 `extension/fixtures/` 静态 HTML 在本地 file 协议外验证选择器逻辑（说明见 extension/README）
