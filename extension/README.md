# Chrome 扩展 — 多平台 JD 收集器

壳（悬浮按钮 / 列表 / 导出）+ 站点 `extractors/`（BOSS · 智联 · 前程 · 猎聘）。

## 安装（Edge / Chrome）

1. `chrome://extensions/` 或 `edge://extensions/`
2. 开启 **开发者模式** → **加载已解压的扩展程序**
3. 选择本目录 `extension/`

升级 v0.3 后请点一次 **重新加载**。

## 支持的详情页 matches

| 平台 | platform | URL 模式（manifest） |
|------|----------|----------------------|
| BOSS 直聘 | `boss` | `https://www.zhipin.com/job_detail/*` |
| 智联招聘 | `zhilian` | `https://www.zhaopin.com/jobdetail/*` · `jobs.zhaopin.com/*` · `m.zhaopin.com/job(s)/*` |
| 前程无忧 | `51job` | `https://jobs.51job.com/*` · `https://www.51job.com/*` |
| 猎聘 | `liepin` | `https://www.liepin.com/job/*` · `https://m.liepin.com/job/*` |

架构：`extractors/common.js`（fallback）→ 各站 extractor → `extractor.js`（路由）→ `content.js`（壳）。

页面结构变化时，选择器可能失效；会回退到 `document.title` + meta + 正文文本块 + URL。

## 使用流程

1. 打开上表任一**职位详情页**（需你自己登录；扩展不爬登录墙）
2. 右下角 **「＋ 收集 JD」**
3. 工具栏扩展图标 → **批量导出 JSON**
4. 导入：
   - 本仓：`input/inbox/` → `python -m boss_jd_batch import-all`
   - Kit：`import_jobs.py`（见 Career Transition Kit intake-guide）

## 导出 schema

```json
{
  "exported_at": "2026-07-22T...",
  "source": "jd-collector-extension",
  "count": 2,
  "jobs": [
    {
      "platform": "boss",
      "job_id": "...",
      "title": "产品经理",
      "company": "某某公司",
      "salary": "20-30K",
      "jd_body": "职位描述...",
      "source_url": "https://www.zhipin.com/job_detail/....html",
      "location": "上海",
      "collected_at": "2026-07-22T..."
    }
  ]
}
```

`platform` ∈ `boss` | `zhilian` | `51job` | `liepin`

## 合规

- 仅在你已打开的页面读取 DOM 并导出
- 不发起匿名爬取、不打平台私有 API、不绕过登录

## 手动验收（无真实站 E2E）

1. 加载扩展后，在四站各打开一条你有权查看的详情页，确认出现「＋ 收集 JD」
2. 各收集 ≥1 条 → 导出 → 检查每条含正确 `platform`
3. 可选静态 fixture：打开 `fixtures/sample-zhilian.html` 无法直接跑 content script（需匹配 host）；可用浏览器 Console 粘贴 `extractors/*.js` 做选择器冒烟，或依赖真实详情页手动验

## 故障排查

- **看不到按钮**：URL 是否落在上表 matches；刷新；扩展是否已重新加载
- **字段不全**：SPA 未渲染完，等 2 秒再收集；或依赖 fallback（至少有 title / jd_body / url）
- **导入无数据**：JSON 是否在 `input/inbox/`，并运行 `import-all`
