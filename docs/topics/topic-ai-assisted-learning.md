---
id: "topic-ai-assisted-learning"
title: "主題：AI 輔助學習"
source: "筆記"
category: "主題層"
tags: ["主題層", "AI 輔助學習", "程式教育"]
author: "進財"
created_at: "2026-12-19"
updated_at: "2026-12-20"
summary: "主題層活文件：AI 輔助學習的目前結論是設計深度決定效果——無護欄傷害學習、提示護欄止血、完整教學法工程化超越課堂最佳實務。含證據梯度、未解矛盾、關鍵篇目與追蹤缺口，週報由此提取。"
source_url: ""
parentTag: "AI"
note_type: "synthesis"
verification_status: "待查證"
review_after: "2027-01-15"
relations:
  - target: "generative-ai-guardrails-learning-pnas"
    type: "related_to"
    reason: "主題證據梯度的負端：無護欄 −17%、提示護欄約 0"
  - target: "ai-tutoring-outperforms-active-learning-kestin"
    type: "related_to"
    reason: "主題證據梯度的正端：完整教學法 +0.63 SD"
  - target: "how-to-read-paper-ai-keshav"
    type: "related_to"
    reason: "委派邊界方法論：只委派可檢查之事、AI 出題考讀者"
  - target: "programming-education-ai"
    type: "related_to"
    reason: "程式教育與 AI 的持續追蹤主題頁"
  - target: "cape-p-practical-sessions-badhani"
    type: "related_to"
    reason: "流程端護欄：AI 照用、認知工作被四階段流程強制回來；僅感知問卷證據"
---

# 主題：AI 輔助學習

## 目前結論

設計深度決定 AI 是增益還是拐杖，模型本身不是變因。證據梯度：無護欄直接給答案，學習受損；提示護欄止血但無增益；完整教學法工程化（逐步鷹架、主動提取、即時回饋），超越課堂主動學習最佳實務。

## 證據梯度

| 設計層級 | 證據 | 效果 |
| --- | --- | --- |
| 無護欄（直接給答案） | Bastani 等人 PNAS 2025，近千名高中生數學 RCT | 練習 +48%，拿掉 AI 考試 −17% |
| 提示護欄（只給提示） | 同上 GPT Tutor 組 | 練習 +127%，考試與對照組無差異 |
| 完整教學法工程化 | Kestin 等人 Scientific Reports 2025，哈佛 194 人交叉 RCT | 效果量 0.63 SD，用時 49 vs 60 分鐘 |
| 流程護欄（CAPE-P） | Badhani 等人 2026，20 人一次實作課試行 | 僅感知問卷（85% 認為 Explain 有助理解），無成效量測 |

## 未解矛盾與缺口

- 護欄止血到增益之間缺什麼機制，未拆解。
- Kestin 為即時後測，無保留／遷移量測；增益倍數算法有再分析爭議（逾兩倍 vs 約 +31%）。
- 兩篇 RCT 皆 2023 年實驗，學生 AI 使用行為可能已改變；程式教育場景的直接 RCT 尚缺。
- 工具端護欄（PNAS）與流程端護欄（CAPE-P）何者有效、能否疊加，未有對照證據；CAPE-P 尚待以無 AI 遷移測驗驗證。

## 關鍵篇目

- 無護欄的生成式 AI 會傷害學習：PNAS 高中數學 RCT（generative-ai-guardrails-learning-pnas）
- AI 家教勝過課堂主動學習：哈佛物理 RCT（ai-tutoring-outperforms-active-learning-kestin）
- 用 AI 讀論文：Keshav 三遍閱讀法的 AI 修訂版（how-to-read-paper-ai-keshav）
- 程式教育與 AI：持續追蹤主題（programming-education-ai）
- 實作課的流程護欄：CAPE-P 框架（cape-p-practical-sessions-badhani）

## 追蹤方向

- 程式家教設計層級對照：給碼／給提示／完整鷹架的實證。
- 評量設計：無 AI 遷移測驗作為導入 AI 的評估標準。
- GenAI-HOTS 證據框架（Wang 等人 2026，晨報提及，未入庫）可作編碼架構。
