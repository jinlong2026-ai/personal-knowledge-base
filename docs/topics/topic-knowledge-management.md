---
id: "topic-knowledge-management"
title: "主題：知識管理方法論"
source: "筆記"
category: "主題層"
tags: ["主題層", "知識管理", "LLM Wiki"]
author: "進財"
created_at: "2026-12-19"
updated_at: "2026-12-25"
summary: "主題層活文件：本知識庫的方法論主軸——LLM 維護 wiki 使知識複利，證據查證紀律使複利可信。分層架構為主題層／篇目層／來源證據層；週報從主題層提取議題；未落地的是 Raw 層、Ingest 連動更新、log 與 lint 寫入協議。"
source_url: ""
parentTag: "知識管理"
note_type: "synthesis"
verification_status: "待查證"
review_after: "2027-01-15"
relations:
  - target: "llm-wiki-karpathy"
    type: "related_to"
    reason: "方法論來源：三層架構與 Ingest／Query／Lint"
  - target: "how-to-read-paper-ai-keshav"
    type: "related_to"
    reason: "委派邊界與 nuggets 累積成本體論"
  - target: "research-protocol"
    type: "related_to"
    reason: "本庫研究助理協議：查證、證據、晨報週報"
  - target: "2026-12-18-weekly-synthesis"
    type: "related_to"
    reason: "首份週報：邊界設計決定 AI 是增益還是拐杖"
  - target: "welcome"
    type: "related_to"
    reason: "知識庫使用指南"
  - target: "paper-introduction-contributions-peyton-jones"
    type: "related_to"
    reason: "寫作端的主張—證據紀律：貢獻可反駁、逐條標證據章節，與本庫結構化證據同構"
  - target: "2026-12-25-weekly-synthesis"
    type: "related_to"
    reason: "2026-12-25 週報統整本主題本週變化：主張—證據紀律在讀、寫、存三端同構"
---

# 主題：知識管理方法論

## 目前結論

LLM 維護 wiki 讓知識複利，證據查證紀律讓複利可信。提取方式隨規模換檔：人自己搜尋、問 Agent 讀庫合成、排程主動巡檢；篇數破百前不需要向量檢索。入庫品質（證據綁定、關係寫理由、矛盾保留）決定提取品質。主張—證據紀律在讀（Keshav 五個 C）、寫（Peyton Jones 貢獻可反駁並標證據章節）、存（本庫結構化證據）三端同構：主張必須可檢驗，證據必須可定位。

## 分層架構（2026-12-19 建立）

| 層 | 內容 | 維護方式 |
| --- | --- | --- |
| 主題層 | 每主題一份活文件：目前結論、證據梯度、未解矛盾、關鍵篇目、追蹤方向 | 入庫時連動更新；週報由此提取議題 |
| 篇目層 | Research／Synthesis 單篇 | 依研究助理協議查證入庫 |
| 來源證據層 | Source Note 與結構化證據 | 證據綁定來源，待查證標記 |

## 未解矛盾與缺口

- Raw 原始層未建：來源改版或連結失效時證據可能斷裂；repo 公開需注意版權與隱私。
- Ingest 連動更新未成紀律：新篇入庫時舊頁與主題頁同步更新，靠人工記得。
- log 與 lint 未寫入 research-protocol（2026-12-16 提出，未決）。
- 關係不對稱與無入邊：2026-12-25 週報修復 8 條 compares_with 單向（產品與 LLM Wiki／Keshav 對照）；剩 5 條未修——指向研究助理協議（治理文件）的 2 條、2026-12-18 週報指向論文與 LLM Wiki 的 3 條，理由見該週報。contradicts 已雙向；新篇（Cherny、Peyton Jones）皆有主題頁入邊。
- 查證債：2026-12-25 盤點 20 篇中 18 篇待查證、15 篇 review_after 同為 2027-01-15，需拆批；Peyton Jones 篇待查證卻未設 review_after。

## 關鍵篇目

- LLM Wiki（Karpathy）：讓 LLM 維護個人知識庫的方法論（llm-wiki-karpathy）
- 用 AI 讀論文：Keshav 三遍閱讀法的 AI 修訂版（how-to-read-paper-ai-keshav）
- 論文 Introduction 怎麼寫：貢獻要可反駁、逐條標證據（paper-introduction-contributions-peyton-jones）
- 研究助理工作協議（research-protocol）
- 週報 2026-12-18（2026-12-18-weekly-synthesis）

## 追蹤方向

- 主題層維護成本實測：入庫連動更新是否真的被執行。
- Query 回寫：有價值問答自動提議入庫的觸發條件。
- 篇數破百時的查詢層升級訊號與方案。
