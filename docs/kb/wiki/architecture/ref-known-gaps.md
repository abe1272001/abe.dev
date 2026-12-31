---
title: '已知缺口'
domain: architecture
type: reference
created: 2026-12-29
updated: 2026-12-31
sources: 4
summary: '還沒測過、沒接上或可以清掉的東西；處理完就從這頁移除'
tags:
  - backlog
  - maintenance
watches:
  - content-collections.ts
  - data/siteMetadata.ts
  - package.json
---

# 已知缺口

> 還沒測過、沒接上或可以清掉的東西；處理完就從這頁移除

狀態以 2026-12-31 的程式碼為準。

## 還沒驗證

- 首頁絲動畫沒有在 Safari 和實體手機上測過
- 改版後的留言區外觀沒有在本機確認過（本機沒有 giscus 設定）

## 寫了但沒接上

- `siteMetadata` 裡沒有程式讀取的設定：`stickyNav`、`theme`、`siteLogo`（指向的 `logo.png` 也不存在）、giscus 的 `theme` 與 `darkTheme`、`newsletter`、`search`（kbar 設定）

## 相依風險

2026-12-31 移除 `contentlayer2` 改用 Content Collections + `@mdx-js/mdx` 後，`pnpm audit --prod` 只剩 **1 個 low 公告**（`katex`，來自 `remark-math` 與 `rehype-katex`），0 個 critical / high / moderate。

## 相關

- [[ref-content-pipeline]] — 內容編譯管線
- [[ref-toolchain]] — 版本限制

## 來源

- [PR 24](https://github.com/abe1272001/abe.dev/pull/24) — 稽核結果
- [PR 25](https://github.com/abe1272001/abe.dev/pull/25) — giscus 主題
- [PR 26](https://github.com/abe1272001/abe.dev/pull/26) — 未測項目
- [PR 29](https://github.com/abe1272001/abe.dev/pull/29) — 未測項目
