---
id: "ai-agent-dot"
title: "Dot（OpenAI Dots）整理與教學"
source: "網路文章"
category: "AI Agent"
tags: ["Dot", "OpenAI", "AI Agent", "教學"]
author: "進財整理"
created_at: "2026-12-14"
updated_at: "2026-12-25"
summary: "OpenAI 的 always-on agent：以長期目標、standing brief 與 Custom Rules 持續推進專案。"
source_url: "https://github.com/jinlong2026-ai/personal-knowledge-base/blob/main/docs/ai-agents/openai-dot.md"
parentTag: "OpenAI"
note_type: "research"
verification_status: "待查證"
review_after: "2027-01-15"
evidence:
  - claim: "Dot 以 standing brief 與 Custom Rules 治理長期目標"
    source_url: "https://www.aiagentslibrary.com/blog/openai-dots-review/"
    source_type: "個人實測"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "待查證"
    evidence_note: "10 項商業任務實測含評分；非官方文件，方案細節待官方查證。來源發布日期未確認，補齊前維持待查證。"
  - claim: "Dot 實作教學與使用限制（購物封鎖、批准摩擦）"
    source_url: "https://aifrontierpost.com/articles/openai-dots-hands-on-tutorial/"
    source_type: "個人實測"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "已查證"
    evidence_note: "教學型實測，限制描述需與官方文件交叉確認。來源發布日期未確認，補齊前維持待查證。"
relations:
  - target: "ai-agent-grok-bot"
    type: "compares_with"
    reason: "Dot 用 standing brief 與 Custom Rules 治理單一 agent，Grok Bot 用職責邊界治理多個 Bots"
  - target: "ai-agent-muse"
    type: "compares_with"
    reason: "反向對照（2026-12-25 週報修復單向關係）：Dot 以 standing brief 長期授權，Muse 以批准卡逐動作治理，入口生態系不同"
  - target: "ai-agent-sandbox-sprites"
    type: "compares_with"
    reason: "反向對照（2026-12-25 週報修復單向關係）：Dot 的 Custom Rules 是規則層治理，sandbox 的 hostname 白名單是同一批准邊界在執行環境層的實作"
---
# Dot（OpenAI Dots）Always-On Agent：背景、相關工作與使用方法

> 更新日期：2026-12-15（證據紀錄試行：重要主張與來源見 Front Matter evidence；無原始證據者標待查證，產品資訊於 2027-01-15 前重新查證）。Dots 於 2026 年 9 月推出，12 月擴大到更多方案；可用性與額度請以官方說明為準。

## 摘要

Dot 是 OpenAI 在 ChatGPT 中推出的 always-on 個人 agent。使用者給予長期目標與責任範圍後，Dot 以自己的雲端電腦、瀏覽器與連結的 apps 持續推進工作，並在需要決策或批准時主動聯繫使用者。本文整理 Dot 的背景、與其他個人 agent 的關係、以 standing brief 與 Custom Rules 為核心的使用作法，並討論其治理議題。

**關鍵詞**：OpenAI Dots、always-on agent、standing brief、Custom Rules、目標委派

![OpenAI Dots 介紹圖](https://gagadget.com/media/cache/9d/39/9d39b832628eadc62cfc0bf3e7d0abb8.webp)

*圖 1：OpenAI Dots 介紹圖。圖片來源：[gagadget](https://gagadget.com/en/728430-openai-unveils-dots-ai-agents-with-human-like-reasoning-and-4000-plugins-for-personalized-help/)。*

## 1. 背景

### 1.1 問題：一次性對話無法承載長期專案

聊天式 AI 的上下文以單次對話為單位，難以承載跨天、跨週的專案狀態。Always-on agent 的設計目標，是讓 agent 持有持續的目標、記憶與工作環境，在使用者不在場時仍能推進並回報。

### 1.2 Dot 的推出

Dots 於 2026 年 9 月在 DevDay 發表，最初提供給 Pro 與 Business Premium 使用者，12 月擴大到 Plus 等方案。每個 dot 有名稱與 handle、自己的雲端電腦與瀏覽器，可連結大量 apps，並能透過 ChatGPT、Slack、Teams 等通道互動。

### 1.3 核心設計

- **目標導向**：委派的是責任範圍，而非單一問題。
- **Standing brief**：長期說明文件，定義監測對象、資料來源、回報頻率與決策界線。
- **Custom Rules**：將動作分為可自行執行、預先批准、執行前詢問、交回使用者四類。
- **活動檢視**：可查看進行中與已完成工作，並暫停排程。

![OpenAI Dots 架構總覽](https://www.oflight.co.jp/columns/diagrams/openai-dots-always-on-personal-agent-2026/overview.en.png)

*圖 2：OpenAI Dots always-on agent 架構總覽。圖片來源：[Oflight](https://www.oflight.co.jp/en/columns/openai-dots-always-on-personal-agent-2026)。*

![四大個人 AI Agent 定位比較](https://jinlong2026-ai.github.io/personal-knowledge-base/docs/ai-agents/images/agent-comparison.svg)

*圖 3：四大個人 AI Agent 定位比較（進財繪製）。*

## 2. 相關工作（Related Work）

### 2.1 Meta Muse

Muse 以消費端日常事務與 Meta 生態系為主，提供免費方案。Dot 則深耕 ChatGPT 使用者與工作場景，強調長期專案與規則治理。

### 2.2 Anthropic Claude Duet

Duet 以主動巡檢與晨間簡報為預設行為。Dot 則要求使用者先寫好 standing brief，agent 的自主範圍由規則明確界定，治理色彩更強。

### 2.3 xAI Grok Bot

Grok Bot 以多個專職 Bots 分工。Dot 以單一 dot 承載一個責任範圍，透過規則而非多 agent 分工來控制複雜度。

### 2.4 小結

Dot 的差異化在於「目標＋規則」的委派模型：把管理學中的職責說明與授權矩陣，轉化為 agent 的行為規格。

## 3. 作法（使用方法）

### 3.1 初始設定

1. 在電腦開啟 chatgpt.com/dots 或 ChatGPT 桌面版，建立 dot。
2. 命名並選擇外觀；名稱成為它的 handle。
3. 先只連結第一個任務需要的 apps，例如郵件、日曆或 Drive。

### 3.2 撰寫 Standing Brief

一份有效的 brief 包含：目標、資料來源、回報頻率、完成標準與禁止事項。

```text
你是我的晨間簡報 dot。
每個工作日早上 8:30，檢查我的日曆與重要郵件。
列出今天會議、每位與會者的最新脈絡、需要我決定的事。
不要寄出任何郵件；需要回覆時只準備草稿。
如果資料來源缺失或過期，直接告訴我，不要猜測。
```

### 3.3 設定 Custom Rules

將動作分類治理：

- **自行執行**：讀取、摘要、草擬。
- **預先批准**：使用者已明確要求的事項。
- **執行前詢問**：寄送、對外發布、修改共享文件。
- **交回使用者**：付款、刪除、簽署。

### 3.4 漸進擴大責任

先給低風險、可驗證的第一任務，檢查活動紀錄與輸出品質，再逐步增加 apps 與自主權。

![Dot 委派模型](https://jinlong2026-ai.github.io/personal-knowledge-base/docs/ai-agents/images/dot-brief.svg)

*圖 4：Dot 以 standing brief 與 Custom Rules 委派工作的模型（進財繪製）。*

## 4. 實證案例：誰用了、怎麼用、效果如何

### 4.1 Diana（AI Agents Library 創辦人）：10 項真實業務任務評測

- **怎麼用**：將 dot 命名為 Sparky，用自己的帳號、收件匣、日曆與檔案，在兩天內執行 10 項業務任務，並以統一五項標準評分。
- **效果**：任務平均 8.8／10，整體體驗 9.2／10。四項任務達 9.8／10：準確比較 AI 平台、建立並發布網頁、依真實業務脈絡規劃內容、設定 recurring job。弱項是會議後追蹤（7／10）、收件匣分類與試算表（各 7.5／10，試算表外觀良好但公式匯入 Google Sheets 後損壞）。
- **解讀**：研究、發布與排程類工作成熟；需要細緻判斷的跟進與格式相容性仍需監督。

### 4.2 AI for Mortals 評測者：購物、旅行與主動抓帳單問題

- **怎麼用**：將 dot 命名為 László，連結 Gmail、Contacts、Drive 與 Slack，交辦 Amazon 購物清單與 Montreal 旅行規劃。
- **效果**：Amazon 直接封鎖其瀏覽器，使用者要求繞過封鎖時 dot 拒絕，改用使用者電腦的 Chrome；旅行規劃則順利操作 Airbnb 與 Air Canada，比較住宿與附近飯店，並從評論中找出 4.75 星房源反覆出現的抱怨。最令人印象深刻的是它未經要求，主動在郵件中發現一個帳務問題。
- **解讀**：網站封鎖是 agent 購物的現實限制；主動發現問題展現 always-on 的價值。

### 4.3 The Slide Factory（行銷代理商）：五小時實務導入

- **怎麼用**：將 dot 命名為 Toby，交辦日曆衝突、客戶跟進、Slack 對話與 SEO 監測等實際工作。
- **效果**：早期就發現客戶討論涉及預算外工作、週一與週三的日曆重疊，並指出一份試算表似乎是唯讀、可能妨礙客戶編輯。SEO 工作有具體進展。
- **問題**：誤以為使用者用 Gmail（實際是 Zoho＋Apple Mail＋Outlook），設定流程失敗並產生三個損壞連結；在 Slack 群組中，同事下午 4:24 要求 PDF 摘要，Toby 約 5:13 才注意到，5:15 送出，約 50 分鐘延遲不符合即時對話期待。
- **解讀**：背景型 agent 的反應速度與整合假設，是團隊導入時要先管理的預期。

### 4.4 Zen Aegis（AI agent 團隊建置者）：單一 dot 擔任幕僚長

- **怎麼用**：將 dot 命名為 Victor，長期負責管理 coding sessions、網站建置與重要客戶收件匣。
- **效果**：完整網站建置中，Victor 自行登記 Claude Code sessions 執行程式撰寫並蒐集圖像素材；評測者認為單一 dot 的表現優於把工作拆給多個工具。
- **問題**：批准提示過於頻繁是最大抱怨；自訂規則可放寬，但內建安全檢查無法完全覆寫。另希望一個帳號能有多個 dots 分擔負載。
- **解讀**：自主權與批准摩擦的平衡，是重度使用者最在意的治理議題。

### 4.5 案例小結

| 任務類型 | 表現 | 代表案例 |
| --- | --- | --- |
| 研究、發布、排程 | 強 | Diana 四項 9.8／10 |
| 旅行規劃與比較 | 強 | László Montreal 行程 |
| 主動發現問題 | 強 | László 帳務問題、Toby 日曆衝突 |
| 購物 | 受網站封鎖限制 | Amazon 封鎖瀏覽器 |
| 即時群組回應 | 弱 | Toby Slack 延遲約 50 分鐘 |
| 格式相容性 | 需驗證 | Diana 試算表公式損壞 |

## 5. 討論

### 5.1 優勢

目標導向適合長期專案；規則治理使自主權可預期；與 ChatGPT、Slack、Teams 整合降低使用摩擦。

### 5.2 限制與風險

- 連結 app 代表 dot 可能在背景讀取並形成記憶，應採最小權限。
- 規則過於模糊會導致 agent 自行擴大範圍；過於嚴格則降低效益。
- 排程與主動研究消耗方案額度，需留意工作量限制。
- 平台間功能不一致，建立入口以桌面為主。

## 6. 結論

Dot 將個人 agent 的使用模式從「下指令」轉變為「寫職責說明與授權規則」。它適合已有 ChatGPT 訂閱、需要長期專案跟進的使用者與團隊。導入成效取決於 brief 的品質與規則的校準，而非單次提示詞。

## 參考文獻

- https://aifrontierpost.com/articles/openai-dots-hands-on-tutorial/
- https://zachdoesai.com/guides/openai-dots/
- https://engerektech.com/en/blog/how-to-use-openai-dots
- https://www.aiagentslibrary.com/blog/openai-dots-review/
- https://www.aiformortals.co/blog/openai-dots
- https://www.theslidefactory.com/post/openai-dots-review
- https://zenaegis.com/openai-dots-review/
