---
title: '工具鏈與版本限制'
domain: architecture
type: reference
created: 2026-12-29
updated: 2026-12-29
sources: 1
summary: '常用指令、檢查機制，以及為什麼停在某些版本；升級前先看'
tags:
  - tooling
  - dependencies
watches:
  - package.json
  - pnpm-workspace.yaml
  - next.config.js
  - eslint.config.mjs
  - lint-staged.config.js
---

# 工具鏈與版本限制

> 常用指令、檢查機制，以及為什麼停在某些版本；升級前先看

## 指令

| 指令                           | 用途                                          |
| ------------------------------ | --------------------------------------------- |
| `pnpm dev`                     | 本機開發                                      |
| `pnpm build:content`           | 只重建 MDX 資料                               |
| `pnpm type-check`、`pnpm lint` | 型別與 lint                                   |
| `pnpm preview`                 | production build 後啟動，用來確認草稿有被濾掉 |

需要 Node 24 與 pnpm 12。剛 clone 時 `.contentlayer/` 還不存在，先跑 `pnpm build:content` 再做型別檢查。

## 檢查機制

- **build 會檢查型別**：有型別錯誤時 `pnpm build` 會失敗，Vercel 部署也會停下。contentlayer 會先產生文章型別，所以全新環境也能檢查。不要加回 `ignoreBuildErrors`
- build 不跑 lint。repo 裡沒有 CI 設定，也沒有自動化測試；lint 與格式靠 pre-commit（`tsc`、`eslint --fix`、`prettier`）
- `pnpm format` 與 pre-commit 都會略過 `.prettierignore` 裡的路徑，包含 `docs/kb` 和 `pnpm-lock.yaml`
- pre-commit 會**自動改寫**程式碼，commit 後值得再看一次 diff，見 [[ref-pitfalls]]
- lint 目前是 0 個錯誤、13 個警告（2026-12-29），都是已知的

## 版本限制（2026-12 的判斷，升級前重新查證）

| 項目                 | 現況           | 原因                                     |
| -------------------- | -------------- | ---------------------------------------- |
| 打包工具             | 用 `--webpack` | Turbopack 沒有和 contentlayer2 一起測過  |
| TypeScript           | 停在 6         | Next.js 的 lint 設定還不支援 7           |
| ESLint               | 停在 9         | 外掛還不支援 10                          |
| sass                 | 停在 1.x       | Next.js 只支援 1.x                       |
| `@opentelemetry/api` | 釘在 `~1.9.0`  | contentlayer2 的相依套件不支援 1.10 以上 |

pnpm 設定都在 `pnpm-workspace.yaml`，包含哪些套件可以跑安裝腳本。新套件的安裝腳本沒跑時，先看 `allowBuilds`。

## 相關

- [[ref-pitfalls]] — 升級時踩過的坑
- [[overview-site-architecture]] — 架構總覽

## 來源

- [PR 24](https://github.com/abe1272001/abe.dev/pull/24) — 依賴升級與保留版本的原因
