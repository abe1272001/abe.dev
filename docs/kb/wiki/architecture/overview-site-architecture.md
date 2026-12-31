---
title: '網站架構總覽'
domain: architecture
type: overview
created: 2026-12-29
updated: 2026-12-31
sources: 2
summary: 'abechen.com 的技術組成、頁面路由、目錄分工與改東西時該去哪裡'
tags:
  - nextjs
  - structure
watches:
  - app/layout.tsx
  - app/sitemap.ts
  - data/siteMetadata.ts
---

# 網站架構總覽

> abechen.com 的技術組成、頁面路由、目錄分工與改東西時該去哪裡

## 技術組成

- Next.js 16（App Router、Turbopack、`typedRoutes`）+ React 19 + Tailwind CSS 4（純 CSS-first），部署在 Vercel，網址 `https://abechen.com`
- 內容用 MDX，由 Content Collections + `@mdx-js/mdx` 在 build 時轉成型別化資料，見 [[ref-content-pipeline]]
- 互動動畫使用 `motion`（透過 `MotionProvider` 非同步載入 `LazyMotion` `domMax`，並尊重系統減少動態偏好）
- 沒有資料庫。留言用 giscus（存在 GitHub Discussions），流量用 Vercel Analytics（`@vercel/analytics/next`）與 Google Analytics

## 路由

| 路由                          | 檔案                              | 備註                                                |
| ----------------------------- | --------------------------------- | --------------------------------------------------- |
| `/`                           | `app/page.tsx`                    | 大標題、絲動畫、最新 5 篇文章                       |
| `/posts`、`/posts/[...slug]`  | `app/posts/`                      | 文章列表與內頁                                      |
| `/tags`、`/tags/[tag]`        | `app/tags/`                       | `dynamicParams = false`，沒有已發佈文章的標籤回 404 |
| `/projects`                   | `app/projects/page.tsx`           | 資料在 `data/projectsData.ts`                       |
| `/about`                      | `app/about/page.tsx`              | 內容在 `data/authors/default.mdx`                   |
| `/feed.xml`                   | `app/feed.xml/route.ts`           | 靜態產生的 RSS                                      |
| `/api/og`                     | `app/api/og/route.tsx`            | 用來產生分享圖，見 [[ref-seo-metadata]]             |
| `/sitemap.xml`、`/robots.txt` | `app/sitemap.ts`、`app/robots.ts` |                                                     |

## 要改什麼，去哪裡

| 想改                               | 位置                                                    |
| ---------------------------------- | ------------------------------------------------------- |
| 網站名稱、描述、社群連結、留言設定 | `data/siteMetadata.ts`                                  |
| 選單                               | `data/headerNavLinks.ts`                                |
| 顏色、行距、全站樣式、文章排版     | `app/globals.css`，見 [[single-line-design]]            |
| MDX 可用元件                       | `components/mdx-components.tsx`                         |
| 複雜互動動畫設定                   | `components/motion-provider.tsx`（使用 `motion/react-m`）|
| 首頁動畫                           | `components/silk/`，見 [[silk-animation]]               |

## 環境變數

| 變數                                                            | 用途                                   |
| --------------------------------------------------------------- | -------------------------------------- |
| `NEXT_PUBLIC_GISCUS_REPO`、`NEXT_PUBLIC_GISCUS_REPOSITORY_ID`   | giscus 的 repo                         |
| `NEXT_PUBLIC_GISCUS_CATEGORY`、`NEXT_PUBLIC_GISCUS_CATEGORY_ID` | giscus 的分類                          |
| `NEXT_GA_ID`                                                    | Google Analytics，只在 production 載入 |
| `BASE_PATH`                                                     | 選填，靜態資源路徑前綴                 |

升級當時，giscus 與 GA 的變數在 Vercel 上只設給 production，所以本機和 preview 看不到留言是正常的。

## 相關

- [[ref-toolchain]] — 版本、指令與為什麼釘住某些版本
- [[ref-seo-metadata]] — 每頁的描述與結構化資料
- [[ref-pitfalls]] — 踩過的坑
- [[ref-known-gaps]] — 已知缺口

## 來源

- [PR 24](https://github.com/abe1272001/abe.dev/pull/24) — 依賴升級
- [PR 26](https://github.com/abe1272001/abe.dev/pull/26) — 全站改版
