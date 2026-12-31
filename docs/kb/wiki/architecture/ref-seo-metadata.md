---
title: 'SEO 與 Metadata'
domain: architecture
type: reference
created: 2026-12-29
updated: 2026-12-31
sources: 3
summary: '標題、描述、分享圖、結構化資料、RSS 與 sitemap 的規則和位置'
tags:
  - seo
  - metadata
watches:
  - app/seo.ts
  - app/layout.tsx
  - app/api/og/route.tsx
  - 'app/posts/[...slug]/page.tsx'
  - components/person-json-ld.tsx
  - content-collections.ts
  - data/siteMetadata.ts
---

# SEO 與 Metadata

> 標題、描述、分享圖、結構化資料、RSS 與 sitemap 的規則和位置

## 規則

- 一般頁面用 `genPageMetadata()`（`app/seo.ts`），每頁都要給自己的 `description`；沒給會退回全站描述
- 頁面標題會自動加上 `| Abe Chen`（`app/layout.tsx` 的 title template），`title` 不要自己加
- 文章頁在 `app/posts/[...slug]/page.tsx` 自己組 metadata，描述來自 `summary`
- 每頁只能有一個 h1
- 語言有兩個值：`language: 'zh-Hant'` 給 `<html lang>` 與 RSS，`locale: 'zh_TW'` 給 Open Graph，不要混用

## 結構化資料

| 類型          | 位置                                         | 出現在      |
| ------------- | -------------------------------------------- | ----------- |
| `Person`      | `components/person-json-ld.tsx`              | 首頁、About |
| `BlogPosting` | `content-collections.ts` 的 `structuredData` | 文章頁      |

結構化資料的網址都要是完整網址。`BlogPosting` 的 `image` 會用 `siteUrl` 補成完整網址，所以文章的 `images` 可以寫 `/static/...`。

## 分享圖

所有頁面（包含文章）都用 `public/static/images/og-image.png`，它是 `/api/og`（`app/api/og/route.tsx`）輸出後存下來的檔案。頁面不直接引用 `/api/og`，所以改了 route 或圖上的文字，要重新存檔才會生效：

1. `pnpm build`
2. `cp .next/server/app/api/og.body public/static/images/og-image.png`

- 圖上的名字、標語和網域讀自 `siteMetadata` 的 `author`、`tagline`、`siteUrl`，不要在 route 裡寫死
- 顏色是 `app/globals.css` 淺色 token 的複本，因為 `ImageResponse` 讀不到 CSS 變數；改 token 時兩邊都要改
- build 時會向 Google Fonts 下載圖上用到的字，沒有網路會 build 失敗

## 網域

正式網域是 `abechen.com`，只設定在 `siteMetadata.siteUrl`。舊的 `abechen.net` 已不再註冊，看到它就是漏改。換網域後，`og-image.png` 要照上面的步驟重新存檔，圖上的網域才會更新。

## 相關

- [[ref-content-pipeline]] — 文章欄位
- [[overview-site-architecture]] — 路由

## 來源

- [PR 24](https://github.com/abe1272001/abe.dev/pull/24) — 網域改為 abechen.com
- [PR 28](https://github.com/abe1272001/abe.dev/pull/28) — 文案、描述與結構化資料
- [c71b2fd](https://github.com/abe1272001/abe.dev/commit/c71b2fd) — 重畫分享圖
