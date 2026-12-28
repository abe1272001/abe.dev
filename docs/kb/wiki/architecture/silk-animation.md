---
title: '首頁絲動畫'
domain: architecture
type: concept
created: 2026-12-29
updated: 2026-12-29
sources: 2
summary: 'WebGL2 絲動畫的結構、時間軸、連續性原則、退路與調整參數'
tags:
  - webgl
  - animation
watches:
  - components/silk/silk.tsx
  - components/silk/silk-scene.ts
  - components/silk/shaders.ts
---

# 首頁絲動畫

> WebGL2 絲動畫的結構、時間軸、連續性原則、退路與調整參數

## 結構

| 檔案                            | 負責                                                      |
| ------------------------------- | --------------------------------------------------------- |
| `components/silk/silk.tsx`      | React 元件：canvas 與四個步驟按鈕                         |
| `components/silk/silk-scene.ts` | 時間軸、彈簧、指標互動、生命週期                          |
| `components/silk/shaders.ts`    | 形狀與上色；同一個 shader 畫兩次，先布面再絲線（`uFill`） |

沒有用 three.js 之類的函式庫，直接寫 WebGL2。

## 時間軸

四步是 Reasoning、Retrieval、Function Call、Evals，摺的中心在寬度的 1/8、3/8、5/8、7/8，按鈕用四欄格線對齊。

`BEATS` 的順序是 0 → 1 → 2 → 3 → 1 → 2 → 3，一輪約 18.6 秒。Evals 之後退回 Retrieval 再跑一次，是刻意表現 agent 檢查後重試。

## 連續性原則

原本每輪結束時摺會瞬間跳回最左邊，步驟之間又幾乎靜止。現在的做法：

- **換輪用交接，不用移動**：舊的摺在原地攤平，新的摺同時長出來（`uPast`、`HANDOVER` = 2.4 秒）
- **布面永遠在流動**：`FLOW` 和步驟無關
- **位置分三層跟隨**：目標滑動 → 彈簧追目標（`pulse`）→ 邊緣再慢一拍（`lag`）

改動時不要直接設定 `pulse` 或 `lag`，除非同時走交接，否則會再次跳格。當時用 45 秒錄影逐格量變化量，最大一格從 30.65 降到 1.26。

## 退路與省電

- 沒有 WebGL2 或 shader 編譯失敗：canvas 加上 `data-plain`，CSS 顯示一條細線
- `prefers-reduced-motion`：只畫一張靜態圖，點按鈕仍會換位置
- 捲出畫面就停止；WebGL context 遺失後會重建
- 寬度小於 640px 時減少絲線與分段；像素比上限 2

## 常調的參數

| 參數                           | 作用                                        |
| ------------------------------ | ------------------------------------------- |
| `BEATS`                        | 步驟順序與秒數                              |
| `FLOW`                         | 布面自己流動的速度                          |
| `HANDOVER`                     | 換輪交接的秒數                              |
| `reach`、`pull`（`step()` 內） | 換步的速度與彈性，`held` 是使用者指著時的值 |

增減步驟時，要同時改 `STEPS`、`BEATS`、按鈕的 `grid-cols-4`，以及程式裡寫死的 0.125、0.25 與 `pulse * 4`。

## 相關

- [[single-line-design]] — 線的整體概念
- [[ref-known-gaps]] — 尚未在 Safari 與實體手機測過

## 來源

- [PR 26](https://github.com/abe1272001/abe.dev/pull/26) — 初版
- [PR 29](https://github.com/abe1272001/abe.dev/pull/29) — 修正跳格與停頓，含量測
