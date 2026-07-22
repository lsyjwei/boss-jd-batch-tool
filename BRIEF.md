# BRIEF — 多平台 JD 手动采集工具

> 一页内说清「做什么、为什么、怎么算成功」。立项后填完 success criteria 才能标记为 `active`。

## 背景

求职时需要在多家国内招聘站批量整理 JD，供 Cursor / Career Transition Kit 做评岗、简历定制。原先仅覆盖 BOSS 直聘；现演进为**多平台手动采集**（通道 A）。

## 目标

Chrome/Edge 扩展：**壳 + 站点 extractor**，在用户已打开的职位详情页点「收集」，批量导出统一 JSON；本仓 CLI 可导入，下游也可交给 Kit `import_jobs.py`。

首波平台：BOSS 直聘 · 智联招聘 · 前程无忧 · 猎聘。

## 约束

- 仅用户打开/已登录页的前端 DOM 抽取与导出；**不做**未授权登录爬取、官方私有 API、自动翻页搜岗
- 统一 mid schema：`platform` + job_id / title / company / salary / jd_body / source_url / location / collected_at
- 时间：最小可用选择器 + 稳健 fallback（title / meta / 正文文本块 / URL）
- 合规：遵守各站 ToS；个人学习与求职整理

## Success Criteria

- [x] 支持一次提交多个岗位（扩展收集列表 → 批量 JSON），无需逐条对话上传
- [x] 每条含 platform 与标题、公司、薪资（若有）、JD 正文、来源链接
- [x] 输出可被 Cursor `@` 引用；可导入本仓 CLI 或 Kit `import_jobs.py`
- [x] README / extension README 说明多平台安装、matches、合规边界

## 参考

- 通道 A 计划：壳 + extractors（boss / zhilian / 51job / liepin）
- 仓库名可暂保留 `boss-jd-batch-tool`，定位已改为多平台采集器
