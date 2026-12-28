---
title: '踩過的坑'
domain: architecture
type: reference
created: 2026-12-29
updated: 2026-12-29
sources: 4
summary: '這個專案實際發生過的問題：症狀、原因與避免方式'
tags:
  - pitfalls
  - debugging
watches:
  - app/globals.css
  - .gitignore
  - components/theme-switcher.tsx
  - components/mdx/Pre.tsx
---

# 踩過的坑

> 這個專案實際發生過的問題：症狀、原因與避免方式

## 樣式

**大標題行距突然變大**

- 原因：commit 時 ESLint 自動修正把 `leading-[1.18]` 改成 `leading-1.18`，Tailwind 不會產生這個 class，而且不報錯
- 避免：非標準數值在 `@theme` 定義成 token

**升級 Tailwind 4 後邊框和間距跑掉**

- 原因：預設邊框色改成 `currentcolor`，`space-*` 與 `divide-*` 的行為也變了，按鈕不再有手指游標
- 現況：`app/globals.css` 的 `@layer base` 有相容樣式，不要當成多餘的刪掉

**複製程式碼時每行之間多一個空行**

- 原因：`rehype-prism-plus` 的每一行是區塊元素，本身又帶換行，`innerText` 會算兩次
- 避免：用 `textContent` 取程式碼，見 `components/mdx/Pre.tsx`

## 主題

**系統模式下，第一次按切換沒反應**

- 原因：`theme` 的值可能是 `system`
- 避免：用 `resolvedTheme`。giscus 也沒有 `system` 主題，要傳 `resolvedTheme`

## 路由與連結

**文章卡片在標籤頁點進去是 404**

- 原因：用了相對連結，在 `/tags/` 底下會解析錯
- 避免：一律寫 `/${post.path}`

**新增的 route 沒有進 git**

- 原因：`.gitignore` 忽略 `*.xml`，連 `app/feed.xml/` 資料夾一起忽略
- 現況：已加例外；再新增 `.xml` 結尾的 route 時也要加

## Next.js 升級

- `params` 變成 Promise，要先 `await`
- GET route 預設不再快取，要靜態就寫 `export const dynamic = 'force-static'`
- `next lint` 已移除，直接呼叫 `eslint`
- lucide-react v1 拿掉品牌圖示

## 動畫

**絲每輪跳一格**：見 [[silk-animation]] 的連續性原則。

## 相關

- [[ref-toolchain]] — 版本限制與檢查機制
- [[single-line-design]] — 設計 token

## 來源

- [PR 24](https://github.com/abe1272001/abe.dev/pull/24) — 升級
- [PR 25](https://github.com/abe1272001/abe.dev/pull/25) — 標籤頁、RSS、主題切換
- [PR 27](https://github.com/abe1272001/abe.dev/pull/27) — 標題行距
- [PR 29](https://github.com/abe1272001/abe.dev/pull/29) — 絲動畫
