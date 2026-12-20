---
id: "generative-ai-guardrails-learning-pnas"
title: "無護欄的生成式 AI 會傷害學習：PNAS 高中數學 RCT"
source: "論文"
category: "程式教育"
tags: ["程式教育", "AI 輔助學習", "PNAS", "RCT", "護欄設計", "認知卸載"]
author: "進財"
created_at: "2026-12-18"
updated_at: "2026-12-20"
summary: "Bastani 等人 PNAS 2025：近千名土耳其高中生數學 RCT。GPT-4 練習時成績大漲（Base +48%、Tutor +127%），但拿掉 AI 後 Base 組考試比對照組低 17%；有教師設計護欄的 Tutor 組傷害基本消除，但也無正效果。表現不等於學習。"
source_url: "https://www.pnas.org/doi/10.1073/pnas.2422633122"
parentTag: "AI"
note_type: "research"
verification_status: "待查證"
review_after: "2027-01-15"
evidence:
  - claim: "練習時 GPT Base 成績提升 48%、GPT Tutor 提升 127%；拿掉 AI 後 Base 組考試比對照組低 17%，Tutor 組傷害基本消除但無正效果"
    source_url: "https://www.pnas.org/doi/10.1073/pnas.2422633122"
    source_type: "論文"
    published_at: "2025-06-25"
    checked_at: "2026-12-18"
    verification_status: "待查證"
    evidence_note: "PNAS 122(26) e2422633122 摘要與搜尋索引全文；原文頁面擷取受限，未逐字核對方法細節"
  - claim: "實驗為土耳其一所大型高中 2023 秋季、約 50 個 9–11 年級班級、近千名學生、四次 90 分鐘課堂練習，班級隨機分派對照／GPT Base／GPT Tutor"
    source_url: "https://app.cochat.ai/papers/10.1073/pnas.2422633122"
    source_type: "媒體報導"
    published_at: ""
    checked_at: "2026-12-18"
    verification_status: "待查證"
    evidence_note: "二手整理，標示需對照原文；單一學校單一科目短期效果為論文自述限制"
  - claim: "Base 組 67% 學生直接貼題目或要求給答案，Tutor 組為 37%；兩組同一 GPT-4 模型，差別只在護欄設計"
    source_url: "https://madlen.io/blog/yapay-zeka-sinifta-ogrenme-pnas-arastirmasi/"
    source_type: "媒體報導"
    published_at: ""
    checked_at: "2026-12-18"
    verification_status: "待查證"
    evidence_note: "二手轉述行為數據，未核對原文表格"
relations:
  - target: "programming-education-ai"
    type: "supports"
    reason: "為程式教育與 AI 主題提供 RCT 等級證據：護欄設計決定 AI 是輔助還是拐杖"
  - target: "how-to-read-paper-ai-keshav"
    type: "related_to"
    reason: "同屬 AI 輔助學習的委派邊界：Keshav 只委派可檢查之事，本篇護欄只給提示不給答案"
  - target: "ai-agent-muse"
    type: "compares_with"
    reason: "批准邊界在教育場景的對應：能力給滿但出口設限，Tutor 護欄即學習版批准卡"
  - target: "cape-p-practical-sessions-badhani"
    type: "compares_with"
    reason: "工具端護欄（只給提示）對流程端護欄（AI 照用、四階段強制認知工作）；本篇 RCT 證據，CAPE-P 僅感知問卷"
  - target: "ai-tutoring-outperforms-active-learning-kestin"
    type: "contradicts"
    reason: "表面結論相反：本篇無護欄 AI 傷害學習，Kestin 完整教學法 AI 家教勝課堂；共同變因是設計深度"
---

# 無護欄的生成式 AI 會傷害學習：PNAS 高中數學 RCT

## 摘要

Bastani、Sungu 等人（Wharton／賓州大學）2025 年發表於 PNAS 的隨機對照實驗：近千名土耳其高中生在數學課堂練習時使用 GPT-4 家教，練習成績大幅提升——無護欄的 GPT Base +48%、有教師設計護欄的 GPT Tutor +127%。但之後拿掉 AI 考試，Base 組比從未用過 AI 的對照組低 17%；Tutor 組的傷害基本消除，卻也沒有正效果。結論：無限制的生成式 AI 提升的是「表現」，傷害的是「學習」；護欄能止血，但止血不等於增益。

## 背景

生成式 AI 提升生產力的證據很多，但教育場景的問題不同：學生在 AI 輔助下把題目做對，不代表學會了。表現（performance）與學習（learning）的落差是教育心理學的老議題，AI 把這個落差放大到可量測的程度。本研究用大規模田野 RCT 直接量測兩者。

## 相關工作（Related Work）

- **Keshav 用 AI 讀論文（本知識庫）**：只委派自己容易檢查的事；本篇護欄只給提示、不給答案，是同一委派邊界在課堂的版本。
- **Agent 批准邊界（本知識庫四篇 Agent 文件）**：能力給滿、出口逐個批准；Tutor 護欄即學習版的批准卡。
- **認知卸載（cognitive offloading）**：把思考外包給工具後，內部技能習得下降；本篇提供 RCT 量級的證據。

## 作法

- **場域**：土耳其一所大型高中，2023–2024 學年秋季，約 50 個 9–11 年級班級、近千名學生。
- **設計**：班級隨機分派三組——對照組（傳統教材）、GPT Base（無護欄 GPT-4）、GPT Tutor（教師設計護欄的 GPT-4，只給提示與引導、不直接給答案）。四次 90 分鐘課堂練習，複習已教內容；之後無 AI 考試。
- **關鍵控制**：兩 AI 組同一模型，差別只在護欄設計，隔離出「設計」而非「模型」的效應。

## 實證案例

- **土耳其高中生（近千人）**：用了什麼——GPT-4 家教（Base／Tutor）；怎麼用——課堂練習解題，Base 組 67% 直接貼題目或要求給答案，Tutor 組 37%（二手轉述，待核對）；效果——練習 Base +48%、Tutor +127%；無 AI 考試 Base −17%、Tutor 與對照組無顯著差異。問題：單一學校、單一科目、短期效果；2023 年 AI 尚新，學生行為可能已改變；機制（為何 Tutor 無正效果）未細拆。

## 討論

三個讀法。第一，**練習成績是壞指標**：+48% 與 −17% 同一組人，任何只看 AI 輔助下表現的評估都會系統性高估學習。第二，**護欄止血但不增益**：Tutor 把傷害消除到零，卻沒有超越傳統教材——提示式家教的設計還沒找到增益來源，或增益需要更長介入。第三，**行為是機制**：Base 組三分之二學生直接要答案，AI 把「想」這一步整段外包；護欄的本質是強迫保留認知努力。

對程式教育的對照直接：學生用 AI 寫作業的正確率同樣是壞指標；評量應含無 AI 的遷移測驗；工具設計應預設提示模式、答案模式需教師開啟。這與 Keshav 第二遍「AI 出題考讀者」同向——保留提取練習，拿掉答案捷徑。

## 結論

無護欄 AI 是拐杖效應的 RCT 證據：當下走得快，拿掉後比沒用過更弱。護欄設計是必要條件，但本研究顯示它尚非充分條件。教育導入 AI 的評估標準應從「輔助下表現」改為「移除後遷移」。

## 參考文獻

- Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö., & Mariman, R. (2025). Generative AI without guardrails can harm learning: Evidence from high school mathematics. PNAS, 122(26), e2422633122. https://www.pnas.org/doi/10.1073/pnas.2422633122
- 更正啟事（作者單位，2025-08-20）：https://www.pnas.org/doi/10.1073/pnas.2518204122
