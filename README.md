# 多平台 JD 手动采集器

在 **BOSS 直聘 · 智联 · 前程无忧 · 猎聘** 职位详情页手动收集 JD，批量导出统一 JSON。  
支持本仓 CLI 导入，也可交给 [Career Transition Kit](https://github.com/lsyjwei) 的 `import_jobs.py`。

> 仓库名暂保留 `boss-jd-batch-tool`；产品定位已从「BOSS 专用」演进为**通道 A 多平台手动采集**。

## 环境

- Python 3.10+：`pip install -r requirements.txt`
- Chrome / Edge 浏览器

## 快速开始

```powershell
git clone https://github.com/lsyjwei/boss-jd-batch-tool.git
cd boss-jd-batch-tool
pip install -r requirements.txt
```

---

## 推荐：扩展收集模式（v0.3 · 多平台）

### 1. 安装扩展

1. 打开 `chrome://extensions/` 或 `edge://extensions/`
2. 开启 **开发者模式** → **加载已解压的扩展程序**
3. 选择：`projects/boss-jd-batch-tool/extension`

详见 [extension/README.md](extension/README.md)

### 2. 收集岗位

1. 登录并打开任一支持站点的**职位详情页**
2. 点击右下角 **「＋ 收集 JD」**
3. 扩展图标 → **批量导出 JSON**

### 3. 导入

**本仓 CLI：**

```powershell
# 将 JSON 保存到 input/inbox/
python -m boss_jd_batch import-all
```

**Career Transition Kit（下游）：**

按 Kit `intake-guide` / `import_jobs.py` 导入同一批 JSON（按 `platform` + `source_url` 去重）。

---

## 合规

- **仅**在用户已打开（通常已登录）的详情页做前端抽取与导出
- **不做**未授权登录爬取、官方私有 API、自动翻页搜岗
- 请遵守各招聘站服务条款；仅供个人学习与求职整理

---

## 备选：HTML 另存为（BOSS 等）

1. Ctrl+S 另存为 → 拖入 `input/inbox/`
2. `python -m boss_jd_batch import-all`

---

## 命令

| 命令 | 作用 |
|------|------|
| `import-all` | **推荐**：inbox（JSON/HTML）+ 解析 + manifest |
| `import-extension` | 仅导入 inbox/*.json（识别 `platform`） |
| `import-html` | 仅解析 html/ |
| `process-inbox` | 仅 HTML 重命名入库 |

---

## 目录

```
boss-jd-batch-tool/
├── extension/              # 壳 + extractors（四站）
│   └── extractors/         # boss / zhilian / 51job / liepin
├── input/inbox/            # 扩展导出 JSON 或 HTML
├── output/manifest.json
└── output/jobs/
```

---

## 版本

- **v0.3** — 多平台壳 + extractors（2026-07-22）
- v0.2 — Chrome 扩展收集模式（BOSS）
- v0.1 — HTML inbox + 解析

## License

MIT — 见 [LICENSE](LICENSE)

## 免责声明

本工具仅供个人学习与求职整理。请遵守各招聘平台服务条款，勿用于未授权爬取或商业用途。
