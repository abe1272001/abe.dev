---
title: '設計系統：一條線'
domain: architecture
type: concept
created: 2026-12-29
updated: 2026-12-29
sources: 2
summary: '全站只用黑、白、一個粉紅和一條線；token 定義、元件規則與無障礙要求'
tags:
  - design
  - tailwind
watches:
  - app/globals.css
  - tailwind.config.js
  - css/prism-plus.css
  - css/prism-one-dark.css
  - components/mdx/Pre.tsx
---

# 設計系統：一條線

> 全站只用黑、白、一個粉紅和一條線；token 定義、元件規則與無障礙要求

## 核心概念

一條線貫穿每一頁，是全站唯一的裝飾：

| 頁面               | 線的作用                                    |
| ------------------ | ------------------------------------------- |
| 首頁               | 展開成一塊絲，見 [[silk-animation]]         |
| 文章列表、Projects | 分隔線，指到時由左往右變粉紅（`.line-row`） |
| 標籤頁             | 線的長度代表文章數                          |
| 文章內頁           | 頂端的閱讀進度                              |

## Token（`app/globals.css`）

| Class                              | 用途                                                  |
| ---------------------------------- | ----------------------------------------------------- |
| `bg-paper`、`text-ink`             | 底色、主要文字                                        |
| `text-soft`                        | 次要文字                                              |
| `border-line`                      | 分隔線                                                |
| `bg-accent`                        | 粉紅色塊與線條                                        |
| `text-accent-text`                 | 粉紅文字。和 `accent` 是不同色值，文字不要用 `accent` |
| `leading-display`、`leading-title` | 首頁與內頁大標題的行距                                |

- 深淺色由 `:root` 與 `.dark` 的 CSS 變數切換，新元件用 token 就不必寫 `dark:`
- 自訂數值優先做成 token，不要寫 `leading-[1.18]` 這類任意值，原因見 [[ref-pitfalls]]
- Tailwind 4 仍透過 `@config` 讀 `tailwind.config.js`：顏色 token 在 CSS，字體與 prose 在 JS 設定檔

## 元件規則

- **整列可點**：標題連結用 `after:absolute after:inset-0` 蓋滿整列，外層要有 `relative`（`.line-row` 已包含）。列內其他連結要加 `relative z-1` 才點得到
- **主題**：判斷深淺色一律用 `resolvedTheme`，不要用 `theme`
- **動態**：hover 效果只給有滑鼠的裝置，並尊重 `prefers-reduced-motion`
- **字體**：Roboto 加 Noto Sans TC；中文字體關閉 preload，瀏覽器只抓用到的字

## 程式碼區塊

- 深淺色主題都用同一塊深色底 `var(--code)`，只由 `.prose pre` 上底色，`code` 保持透明
- 區塊外觀在 `css/prism-plus.css`，語法顏色在 `css/prism-one-dark.css`
- 左右留白放在每一行（`.code-line`），標示行的粉紅底色才能貼齊兩側
- 複製按鈕：滑鼠指到或鍵盤聚焦時出現，觸控螢幕一直顯示

## 相關

- [[silk-animation]] — 首頁動畫
- [[ref-pitfalls]] — 行距與主題的坑

## 來源

- [PR 26](https://github.com/abe1272001/abe.dev/pull/26) — 改版
- [PR 27](https://github.com/abe1272001/abe.dev/pull/27) — 行距改成 token
