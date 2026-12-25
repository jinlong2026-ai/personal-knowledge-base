---
id: "ai-agent-grok-bot"
title: "Grok Bot（xAI）整理與教學"
source: "網路文章"
category: "AI Agent"
tags: ["Grok Bot", "xAI", "AI Agent", "教學"]
author: "進財整理"
created_at: "2026-12-14"
updated_at: "2026-12-25"
summary: "xAI 的多 Bot 隊友系統：每個 Bot 一個職責，共用雲端電腦，以 Skill 與 Routine 自動化重複工作。"
source_url: "https://github.com/jinlong2026-ai/personal-knowledge-base/blob/main/docs/ai-agents/grok-bot.md"
parentTag: "xAI"
note_type: "research"
verification_status: "待查證"
review_after: "2027-01-15"
evidence:
  - claim: "Grok Bot 多 Bot 分工、共用雲端電腦、Skill 與 Routine"
    source_url: "https://yuvalgg.com/reviews/grok-bot-review"
    source_type: "個人實測"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "待查證"
    evidence_note: "建置 Email CRM 完整案例；數字為作者自述。來源發布日期未確認，補齊前維持待查證。"
  - claim: "14 天生活行政自動化，每週行政時間大幅下降"
    source_url: "https://starkslab.com/grok-bot/how-i-got-a-day-of-my-week-back-in-14-days-using-grok-bot-2129562168836210688"
    source_type: "個人實測"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "待查證"
    evidence_note: "前後對照自述，無對照組，效果僅供參考。來源發布日期未確認，補齊前維持待查證。"
relations:
  - target: "ai-agent-duet"
    type: "compares_with"
    reason: "反向對照（2026-12-25 週報修復單向關係）：Grok Bot 以多 Bot 職責邊界換組裝自由度，Duet 以單一 agent 主動巡檢降低設定成本"
  - target: "ai-agent-dot"
    type: "compares_with"
    reason: "反向對照（2026-12-25 週報修復單向關係）：Grok Bot 用職責邊界治理多個 Bots，Dot 用 standing brief 與 Custom Rules 治理單一 agent"
---
# Grok Bot（xAI）多 Agent 隊友系統：背景、相關工作與使用方法

> 更新日期：2026-12-15（證據紀錄試行：重要主張與來源見 Front Matter evidence；無原始證據者標待查證，產品資訊於 2027-01-15 前重新查證）。Grok Bot 與 Grok 聊天 App 是不同產品；方案與功能請以官方文件為準。

## 摘要

Grok Bot 是 xAI 推出的 AI 隊友系統。使用者可建立多個有名、有職責、有記憶的 Bots，它們共用一台持久的雲端電腦，具備瀏覽器、終端機與檔案系統，即使使用者關上筆電也能持續工作。本文整理 Grok Bot 的背景、與其他個人 agent 的差異、以 Skill 與 Routine 為核心的作法，並討論多 agent 治理議題。

**關鍵詞**：Grok Bot、xAI、多 agent、Skill、Routine、工作流程自動化

![Grok Bot 介紹圖](https://cdn.maily.so/du/trendium.ai/202608/1787221851602236.png)

*圖 1：Grok Bot 介紹圖。圖片來源：[Trendium AI 電子報](https://maily.so/trendium.ai/posts/wdr9q649olx)。*

## 1. 背景

### 1.1 問題：單一 agent 的職責過載

當單一 agent 同時負責郵件、研究、開發與營運時，記憶與指令容易互相干擾，品質難以穩定。多 agent 分工的思路是：每個 agent 只負責一件事，透過交接協作，如同小型團隊。

### 1.2 Grok Bot 的推出

Grok Bot 於 2026 年 8 月進入 beta，11 月推出 1.0。它與 Grok 聊天 App 是不同產品：前者是能實際執行工作的隊友系統，後者是問答型聊天。使用者從 x.ai/bot 下載 App，登入後建立 Bots，並連結需要的 apps。

### 1.3 核心設計

- **一 Bot 一職責**：每個 Bot 有名稱、任務、對話與記憶。
- **共用雲端電腦**：所有 Bots 共用瀏覽器、終端機、檔案與登入狀態。
- **Skill**：把做事方法存成可重用技能，供所有 Bots 使用。
- **Routine**：以排程或事件觸發自動執行。
- **批准機制**：寄送、發布、付款、刪除等風險動作先請使用者批准。

![四大個人 AI Agent 定位比較](https://jinlong2026-ai.github.io/personal-knowledge-base/docs/ai-agents/images/agent-comparison.svg)

*圖 2：四大個人 AI Agent 定位比較（進財繪製）。*

## 2. 相關工作（Related Work）

### 2.1 Meta Muse

Muse 以單一全能個人 agent 為中心，強調生活與工作混合任務。Grok Bot 則把能力拆給多個專職 Bots，適合自行設計流程的進階使用者。

### 2.2 OpenAI Dot

Dot 以 standing brief 與 Custom Rules 治理單一 agent 的長期責任。Grok Bot 的治理單位是 Bot 本身：用職責邊界取代部分規則。

### 2.3 Anthropic Claude Duet

Duet 強調主動巡檢與晨間簡報，降低設定成本。Grok Bot 則提供更高的組裝自由度，但需要使用者投入流程設計。

### 2.4 小結

Grok Bot 的差異化在於編排（orchestration）：它販售的不是單一助手，而是一套組建 agent 團隊的基礎設施。

## 3. 作法（使用方法）

### 3.1 初始設定

1. 從 x.ai/bot 下載桌面或手機 App，登入並確認方案包含 Grok Bot。
2. 建立第一個 Bot，命名並定義單一職責。
3. 先連結任務需要的 apps；沒有 connector 的網站，再用瀏覽器操作，登入與驗證由使用者接手。

### 3.2 定義 Bot 職責

第一則訊息應包含：目標、來源、輸出格式、禁止事項與批准界線。

```text
你是我的收件匣整理 Bot。
目標：每天找出需要我處理的郵件。
來源：Gmail 與 Google Calendar。
格式：先列緊急事項，再列待回覆草稿，最後列可封存清單。
界線：不要寄信、不要取消訂閱、不要刪除；任何對外動作先問我。
如果來源缺失或資料過期，告訴我，不要猜測。
```

### 3.3 從任務到自動化

1. **Chat**：先用對話把任務做對一次。
2. **Skill**：把成功流程存成技能，固定方法。
3. **Routine**：設定排程或事件觸發，讓它自動重複。
4. **擴編**：當新職責出現時，再建立新 Bot 並定義交接方式。

![Grok Bot 團隊架構](https://jinlong2026-ai.github.io/personal-knowledge-base/docs/ai-agents/images/grok-team.svg)

*圖 3：Grok Bot 多 Bot 分工、Skill 與 Routine 架構（進財繪製）。*

## 4. 實證案例：誰用了、怎麼用、效果如何

### 4.1 Yuval（創業者）：用對話建置完整 Email CRM

- **怎麼用**：連結 GitHub、Vercel、Gmail 與 Google Calendar，以連續對話要求 Grok Bot 建置業務用 email CRM，分四階段推進。
- **效果**：第一階段匯入業務 Gmail 全部歷史，找到 4,518 個對話、12,604 封郵件，移除 9,102 封重複郵件，建置並託管應用程式，每 30 分鐘同步新郵件。第二階段學習作者語氣產生草稿，加入一鍵批准佇列；當草稿出現範本括號被使用者指出後，Bot 修改規則，凡含範本文字的草稿一律重寫。後續接上 PayPal，並把自動寄送鎖定到「先證明可靠」為止。另完成網站 SEO 與 AI 搜尋基礎設定，並運行每日晨間簡報與每週三次新聞貼文 routine。
- **解讀**：能寫程式、部署並持續迭代，是 Grok Bot 與純聊天助手的根本差異；評測給予 10／10。

### 4.2 Starkslab 作者：14 天把每週行政時間從 9 小時 40 分降到 2 小時 5 分

- **怎麼用**：先記錄一週生活行政耗時（電話等待、收件匣、帳務、補貨、訂旅行共 9 小時 40 分），再建立名為 Errands 的 Bot，定義每週職責：列出拖延的電話、監看帳單與續訂、維護補貨清單與價格上限、每月處理資料仲介退出申請；電話、付款與註冊需批准，週五彙報。
- **效果**：第一天整理三週收件匣，找出 11 件需處理事項（4 帳單、3 續訂、2 配送問題、2 表單），改以每天早上處理 3 件的節奏推進。拖延兩週的旅行在給定日期與預算後，航班、飯店與租車以一份計畫回傳，一次批准完成。補貨清單在降價時主動通知。兩週後同類行政工作降至 2 小時 5 分。
- **解讀**：「給職責而非任務清單」加上週報節奏，是效果的關鍵設計。

### 4.3 Do Not Churn 作者：4 個 Bots 分工兩週

- **怎麼用**：建立 4 個專職 Bots：CFO 財務 Bot 每月詢問實際使用的訂閱並代為爭取退款；Research Bot 每天三次彙整追蹤對象的貼文；Odysseus 負責旅行後勤與夫妻雙方日曆同步；另有日常營運 Bot。
- **效果**：作者以八年管理客服團隊的經驗評估，認為分工模式如同雇用員工：命名、給角色、連結 apps、示範一次、排程執行。用「Teach a task」錄製自己操作瀏覽器的過程，可轉成可重用 skill。
- **問題**：Routine 每次喚醒都消耗額度，即使無事可做；15 分鐘一次的 routine 一天執行 96 次，成本需管理。
- **解讀**：多 Bot 分工適合行政量大的人，但排程頻率要與額度一起設計。

### 4.4 Casper（Deeprooted AI）：電話、購物、隱私與影片剪輯

- **怎麼用**：以 chief-of-staff Bot 處理訂位與購物，安裝社群分享的隱私 Bots（Call List Remover、Privacy Scrubber）自動處理 people-search 網站退出，並以自製 HyperBot 剪輯短影片。
- **效果**：以一則手機訊息完成日曆同步、提醒與 OpenTable 訂位；購物自動帶入 Vault 地址並在付款前要求批准；隱私 Bots 以每月 routine 重新檢查。
- **問題**：Amazon 封鎖 AI agent；30 美元方案用量吃緊，影片剪輯消耗 200 美元方案約 6–8% 週用量；Apple App 直接自動化有同步限制。
- **解讀**：能力邊界主要來自網站封鎖與用量成本，而非任務理解。

### 4.5 案例小結

| 任務類型 | 表現 | 代表案例 |
| --- | --- | --- |
| 建置與部署軟體 | 強 | Yuval Email CRM 四階段 |
| 生活行政自動化 | 強 | Starkslab 每週省約 7.5 小時 |
| 多 Bot 分工 | 強 | Do Not Churn 4 Bots |
| 購物 | 受網站封鎖限制 | Amazon 封鎖 |
| 高頻 routine | 成本需管理 | 15 分鐘一次＝一天 96 次 |

## 5. 討論

### 5.1 優勢

分工使記憶與品質可累積；Skill 與 Routine 把一次性成功轉化為長期自動化；終端機與檔案系統支援開發與營運場景。

### 5.2 限制與風險

- 所有 Bots 共用同一台電腦與登入狀態，權限規劃需謹慎。
- 沒有免費方案時，需先確認訂閱內容與用量限制。
- 批准請求可能有時效，長時間離線會使任務停在等待狀態。
- Bot 數量增加後，需要命名與職責治理，避免重複與衝突。

## 6. 結論

Grok Bot 代表個人 agent 的「團隊化」路線：以分工、技能與排程取代單一全能助手。它最適合願意投入流程設計、希望自動化大量重複工作的進階使用者。導入建議從單一 Bot 與單一 Routine 開始，驗證後再擴編。

## 參考文獻

- https://thegrokbotguide.com/how-to-use-grok-bot/
- https://agentmsgr.com/blog/how-to-use-grok-bot/
- https://grokbotguide.help/guides/how-to-use-grok-bot/
- https://yuvalgg.com/reviews/grok-bot-review
- https://starkslab.com/grok-bot/how-i-got-a-day-of-my-week-back-in-14-days-using-grok-bot-2129562168836210688
- https://www.donotchurn.com/p/running-my-admin-on-grok-bot
