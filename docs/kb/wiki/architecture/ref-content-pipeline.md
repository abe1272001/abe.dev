---
title: '內容流程（MDX 與 contentlayer2）'
domain: architecture
type: reference
created: 2026-12-29
updated: 2026-12-29
sources: 2
summary: '文章 frontmatter 欄位、草稿規則、MDX 外掛順序，以及 build 時會寫出的檔案'
tags:
  - contentlayer
  - mdx
watches:
  - contentlayer.config.ts
  - utils/contentlayer.ts
  - components/mdx-components.tsx
---

# 內容流程（MDX 與 contentlayer2）

> 文章 frontmatter 欄位、草稿規則、MDX 外掛順序，以及 build 時會寫出的檔案

## 新增文章

在 `data/posts/` 放 `YYYYMMDD-slug.mdx`，網址是 `/posts/<檔名>`。

| 欄位      | 必填 | 說明                                                          |
| --------- | ---- | ------------------------------------------------------------- |
| `title`   | 是   |                                                               |
| `date`    | 是   | 型別是字串，用 `YYYY-MM-DD`；排序直接比字串，格式不一致會排錯 |
| `tags`    | 否   | 預設空陣列；網址用 `github-slugger` 轉換                      |
| `summary` | 否   | 用於列表、meta description、RSS                               |
| `draft`   | 否   | 見下方                                                        |
| `lastmod` | 否   | 用於 sitemap 與結構化資料                                     |
| `images`  | 否   | 取第一張當結構化資料的 `image`，不影響分享圖                  |

`layout`、`bibliography`、`canonicalUrl` 有定義，但目前沒有程式使用。

## 草稿規則

- `allCoreContent()`（`utils/contentlayer.ts`）只在 `NODE_ENV === 'production'` 時濾掉草稿，所以 `pnpm dev` 看得到草稿
- 正式站的草稿網址回 404，RSS、sitemap、標籤頁也不會列出
- **新增任何列出文章的地方，都要經過 `allCoreContent()`**；直接用 `allPosts` 會把草稿放出去

## MDX 寫法

- 程式碼區塊標題：` ```js:nuxt.config.ts `（`rehype-code-titles`）
- 標示特定行：` ```js:nuxt.config.ts {2,5-7} `。`{` 前面一定要有空格，否則不會標示，也不會報錯
- 語法標示用 Shiki，在 build 時產生；不認得的語言會顯示成純文字
- 內文的 `#` 會被轉成 h2，因為頁面標題已經是唯一的 h1；外觀大小由 `.mdx-h1` 保留
- `<Hidden>` 包住的內容不顯示；`<Image>` 對應 `next/image`
- 支援 GFM、數學式（KaTeX）與 GitHub 風格的提示框
- Mermaid **目前沒有啟用**：`rehypeMermaid` 在 `contentlayer.config.ts` 被註解掉

外掛順序有意義：`rehypeCodeTitles` 要在 `rehypeShiki` 前面。

## Build 時寫出的檔案

`onSuccess` 會寫兩個檔案：

- `app/tag-data.json`：有進版控，但沒有程式讀它，標籤頁是自己計算的。每次 build 都可能讓它出現在 `git status`，不用跟著 commit
- `public/search.json`：已被 git 忽略。設定檔寫的是 `kbar` 搜尋，但站上還沒有搜尋介面

## 相關

- [[overview-site-architecture]] — 路由與目錄
- [[ref-known-gaps]] — 沒用到的設定與檔案

## 來源

- [PR 25](https://github.com/abe1272001/abe.dev/pull/25) — 標籤頁、RSS 與草稿處理
- [PR 28](https://github.com/abe1272001/abe.dev/pull/28) — 每頁只留一個 h1
