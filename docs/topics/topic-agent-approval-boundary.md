---
id: "topic-agent-approval-boundary"
title: "主題：Agent 批准邊界"
source: "筆記"
category: "主題層"
tags: ["主題層", "AI Agent", "批准邊界"]
author: "進財"
created_at: "2026-12-19"
updated_at: "2026-12-25"
summary: "主題層活文件：個人 Agent 的核心設計問題是批准邊界——能力給滿、出口逐個批准。四家產品治理方式不同，sandbox 補上執行環境層，Cherny 的 auto mode 補上判斷層（第二個模型批准）；未解的是 taint、身分綁定、簽名收據與 auto mode 誤擋／漏擋率。"
source_url: ""
parentTag: "AI Agent"
note_type: "synthesis"
verification_status: "待查證"
review_after: "2027-01-15"
relations:
  - target: "ai-agent-muse"
    type: "related_to"
    reason: "批准卡治理自主行動的代表"
  - target: "ai-agent-duet"
    type: "related_to"
    reason: "主動巡檢與晨報的自主程度設計"
  - target: "ai-agent-dot"
    type: "related_to"
    reason: "standing brief 與 Custom Rules 治理"
  - target: "ai-agent-grok-bot"
    type: "related_to"
    reason: "多 Bot 分工與責任邊界"
  - target: "ai-agent-sandbox-sprites"
    type: "related_to"
    reason: "執行環境層：隔離、hostname 白名單、taint 缺口"
  - target: "claude-code-boris-cherny"
    type: "related_to"
    reason: "判斷層：auto mode 由第二個模型批准，批准疲勞的解法與其損害上限問題"
  - target: "2026-12-25-weekly-synthesis"
    type: "related_to"
    reason: "2026-12-25 週報統整本主題本週變化：判斷層加入後，驗收網決定放手程度"
---

# 主題：Agent 批准邊界

## 目前結論

個人 Agent 的競爭不在能力，在批准邊界設計：自主到哪一步、什麼動作要人批准、批准後資料流向哪。三層問題——隔離（跑壞主機）、批准（連去哪／做什麼）、資料流向（taint）——前兩層已有成熟做法，第三層仍靠使用者自律。2026-12-24 新增判斷層證據：Claude Code 的 auto mode 把批准者換成第二個模型（Cherny 自述全開使用），批准疲勞可解，但誤判的損害上限仍由執行環境層決定，兩層互補而非替代。

## 各家做法對照

| 產品 | 治理方式 | 邊界特點 |
| --- | --- | --- |
| Muse（Meta） | 批准卡 | 消費級日常任務，逐動作批准 |
| Claude Duet（Anthropic） | 主動巡檢＋晨報 | 單 Agent 主動找事，設定成本低 |
| Dot（OpenAI） | standing brief＋Custom Rules | 長期目標授權，規則先行 |
| Grok Bot（xAI） | 多 Bot 分工 | 責任邊界切分，組裝自由度高 |
| Datasette Agent × Sprites | 每對話一台離線 microVM＋hostname 白名單 | 執行環境層出口批准 |
| Claude Code auto mode | 第二個模型（classifier）審查工具呼叫放行 | 判斷層批准，誤擋可教、誤判損害靠隔離層兜底 |

## 未解矛盾與缺口

- 資料殘留（taint）：資料進 sandbox 後磁碟殘留，之後批准連外可能暴露；缺不可逆 taint lock。
- 身分綁定：靠 org API token，非可攜 Agent DID，跨系統授權來源不可驗證。
- 缺簽名執行收據，稽核只能信任平台日誌。
- 四家產品資訊皆待查證，review_after 2027-01-15 同日到期，需拆批查證。
- auto mode 誤擋／漏擋率無數據（Cherny 自述、留言承認誤擋在修），判斷層可信度尚無量測。

## 關鍵篇目

- Muse／Claude Duet／Dot／Grok Bot 四篇整理與教學（ai-agent-muse 等）
- Agent Sandbox 設計：Datasette Agent × Fly Sprites 2.0 與邊界缺口（ai-agent-sandbox-sprites）
- Claude Code 創造者怎麼用 Claude Code：Boris Cherny 的 12 點（claude-code-boris-cherny）

## 追蹤方向

- taint lock 與簽名收據的實作案例。
- 網路層身分治理（Tailscale device approval／tag／grants）與 sandbox 的接合。
- 批准疲勞：批准卡太頻繁時使用者盲按的實證；auto mode 誤擋／漏擋率數據（Cherny 串文未給，待查證）。
- 驗收網與放手程度（2026-12-25 週報）：verify skill／CI 等自動驗收越完整，規格越可高層次；無自動驗收的場景（介面、內容正確性）規格粒度不能照搬 Cherny 做法，待實測對照。
