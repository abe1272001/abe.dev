---
title: '內容流程（MDX 與 Content Collections）'
domain: architecture
type: reference
created: 2026-12-29
updated: 2026-12-31
sources: 2
summary: '文章 frontmatter 欄位、草稿規則、Content Collections 與 @mdx-js/mdx 編譯管線與外掛順序'
tags:
  - content-collections
  - mdx
watches:
  - content-collections.ts
  - utils/content.ts
  - components/mdx-components.tsx
---

# 內容流程（MDX 與 Content Collections）

> 文章 frontmatter 欄位、草稿規則、Content Collections 與 @mdx-js/mdx 編譯管線與外掛順序

## 編譯架構

- 由 `content-collections.ts` 定義 `posts`（`data/posts/`）與 `authors`（`data/authors/`），在 build／dev 時產出型別化資料到 `.content-collections/generated`（alias：`content-collections`）
- MDX 直接透過官方 `@mdx-js/mdx` 的 `compile()`（搭 `context.cache`）編譯，並在 `components/mdx-components.tsx` 以 `runSync()` 渲染；刻意不用 `@content-collections/mdx`，因為它底層依賴舊版 `mdx-bundler`（會帶進 7 個中高度弱點公告），且本站 MDX 內文不使用 ESM `import`

## 新增文章

在 `data/posts/` 放 `YYYYMMDD-slug.mdx`，網址是 `/posts/<檔名>`。

| 欄位      | 必填 | 說明                                                                     |
| --------- | ---- | ------------------------------------------------------------------------ |
| `title`   | 是   |                                                                          |
| `date`    | 是   | 寫 `YYYY-MM-DD`；Zod 會把 YAML 未加引號解析出的 `Date` 正規化成字串排序  |
| `tags`    | 否   | 預設空陣列；網址用 `github-slugger` 轉換                                 |
| `summary` | 否   | 用於列表、meta description、RSS                                          |
| `draft`   | 否   | 見下方                                                                   |
| `lastmod` | 否   | 用於 sitemap 與結構化資料，同樣正規化成 `YYYY-MM-DD` 字串                |
| `images`  | 否   | 支援字串或字串陣列；取第一張當結構化資料的 `image`，不影響分享圖         |

## 草稿規則

- `allCoreContent()`（`utils/content.ts`）只在 `NODE_ENV === 'production'` 時濾掉草稿，所以 `pnpm dev` 看得到草稿
- 正式站的草稿網址回 404，RSS、sitemap、標籤頁也不會列出
- **新增任何列出文章的地方，都要經過 `allCoreContent()`**；直接用 `allPosts` 會把草稿放出去

## MDX 寫法

- 程式碼區塊標題：` ```js:nuxt.config.ts `（`rehype-code-titles`）
- 標示特定行：` ```js:nuxt.config.ts {2,5-7} `。`{` 前面一定要有空格，否則不會標示，也不會報錯
- 語法標示用 Shiki，在 build 時產生；不認得的語言會顯示成純文字
- 內文的 `#` 會被轉成 h2，因為頁面標題已經是唯一的 h1；外觀大小由 `.mdx-h1` 保留
- `<Hidden>` 包住的內容不顯示；`<Image>` 對應 `next/image`
- 支援 GFM、數學式（KaTeX）與 GitHub 風格的提示框

外掛順序有意義：`rehypeCodeTitles` 要在 `rehypeShiki` 前面。

## 相關

- [[overview-site-architecture]] — 路由與目錄
- [[ref-known-gaps]] — 沒用到的設定與檔案
- [[ref-pitfalls]] — Content Collections 型別與 YAML 踩坑

## 來源

- [PR 25](https://github.com/abe1272001/abe.dev/pull/25) — 標籤頁、RSS 與草稿處理
- [PR 28](https://github.com/abe1272001/abe.dev/pull/28) — 每頁只留一個 h1
