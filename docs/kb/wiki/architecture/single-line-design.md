---
title: '設計系統：一條線'
domain: architecture
type: concept
created: 2026-12-29
updated: 2026-12-31
sources: 2
summary: '全站只用黑、白、一個粉紅和一條線；Tailwind v4 CSS-first token 定義、元件規則與無障礙要求'
tags:
  - design
  - tailwind
watches:
  - app/globals.css
  - css/code-block.css
  - components/mdx/Pre.tsx
  - components/motion-provider.tsx
---

# 設計系統：一條線

> 全站只用黑、白、一個粉紅和一條線；Tailwind v4 CSS-first token 定義、元件規則與無障礙要求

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

- 全站採用純 Tailwind CSS v4 CSS-first（已移除 `tailwind.config.js`）：`@plugin '@tailwindcss/typography'`、`@custom-variant dark`、字型變數、顏色 token 與 `.prose` 排版客製都在 `app/globals.css`
- 深淺色由 `:root` 與 `.dark` 的 CSS 變數切換，新元件用 token 就不必寫 `dark:`
- 自訂數值優先做成 token，不要寫 `leading-[1.18]` 這類任意值，原因見 [[ref-pitfalls]]

## 元件規則

- **整列可點**：標題連結用 `after:absolute after:inset-0` 蓋滿整列，外層要有 `relative`（`.line-row` 已包含）。列內其他連結要加 `relative z-1` 才點得到
- **主題**：判斷深淺色一律用 `resolvedTheme`，不要用 `theme`
- **動態**：hover 效果只給有滑鼠的裝置，並尊重 `prefers-reduced-motion`。換頁進場用純 CSS `.page-enter`（避免阻擋首次繪製）；複雜互動用 `motion/react-m`（`m.*`），由 `MotionProvider` 統一提供 `LazyMotion`（`domMax`、`strict`）與 `MotionConfig reducedMotion="user"`
- **字體**：Roboto 加 Noto Sans TC；中文字體關閉 preload，瀏覽器只抓用到的字

## 程式碼區塊

- 深淺色主題都用同一塊深色底 `var(--code)`，由 Shiki 寫在 `pre` 上
- 區塊外觀在 `css/code-block.css`；語法顏色來自 Shiki 的 `one-dark-pro` 主題，在 `content-collections.ts` 設定，註解顏色有調亮
- 左右留白放在每一行（`.line`），標示行的粉紅底色才能貼齊兩側
- 複製按鈕：滑鼠指到或鍵盤聚焦時出現，觸控螢幕一直顯示

## 相關

- [[silk-animation]] — 首頁動畫
- [[ref-pitfalls]] — 行距、主題與動畫的坑

## 來源

- [PR 26](https://github.com/abe1272001/abe.dev/pull/26) — 改版
- [PR 27](https://github.com/abe1272001/abe.dev/pull/27) — 行距改成 token
