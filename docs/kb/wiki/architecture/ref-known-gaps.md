---
title: '已知缺口'
domain: architecture
type: reference
created: 2026-12-29
updated: 2026-12-29
sources: 4
summary: '還沒測過、沒接上或可以清掉的東西；處理完就從這頁移除'
tags:
  - backlog
  - maintenance
watches:
  - contentlayer.config.ts
  - data/siteMetadata.ts
  - package.json
  - app/api/og/route.tsx
---

# 已知缺口

> 還沒測過、沒接上或可以清掉的東西；處理完就從這頁移除

狀態以 2026-12-29 的程式碼為準。

## 還沒驗證

- 首頁絲動畫沒有在 Safari 和實體手機上測過
- 改版後的留言區外觀沒有在本機確認過（本機沒有 giscus 設定）

## 寫了但沒接上

- 站內搜尋：會產生 `public/search.json`，但沒有搜尋介面
- `/api/og`：可以產圖，但沒有頁面使用
- Mermaid：套件有安裝，外掛被註解掉
- `siteMetadata` 裡沒有程式讀取的設定：`stickyNav`、`theme`、`siteLogo`（指向的 `logo.png` 也不存在）、giscus 的 `theme` 與 `darkTheme`、`newsletter`

## 可以清理

- `app/tag-data.json`：沒有程式讀取，但每次 build 會重寫，版控裡的內容也已過時
- 文章欄位 `layout`、`bibliography`、`canonicalUrl` 沒有使用
- `sass` 有安裝，但專案裡沒有 `.scss` 檔
- `pnpm format` 會因 `css/prism-one-dark.css` 和 `pnpm-lock.yaml` 格式不符而失敗。lockfile 應加進 `.prettierignore`，不要用 `format:fix` 重排

## 相依風險

2026-12-27 升級後，`pnpm audit --prod` 剩 11 個公告（0 個 critical），10 個來自 contentlayer2，1 個來自沒啟用的 rehype-mermaid。

## 相關

- [[ref-content-pipeline]] — build 時寫出的檔案
- [[ref-toolchain]] — 版本限制

## 來源

- [PR 24](https://github.com/abe1272001/abe.dev/pull/24) — 稽核結果
- [PR 25](https://github.com/abe1272001/abe.dev/pull/25) — giscus 主題
- [PR 26](https://github.com/abe1272001/abe.dev/pull/26) — 未測項目
- [PR 29](https://github.com/abe1272001/abe.dev/pull/29) — 未測項目
