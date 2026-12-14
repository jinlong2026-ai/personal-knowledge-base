# Dot（OpenAI Dots）Always-On Agent：背景、相關工作與使用方法

> 更新日期：2026-12-14。Dots 於 2026 年 9 月推出，12 月擴大到更多方案；可用性與額度請以官方說明為準。

## 摘要

Dot 是 OpenAI 在 ChatGPT 中推出的 always-on 個人 agent。使用者給予長期目標與責任範圍後，Dot 以自己的雲端電腦、瀏覽器與連結的 apps 持續推進工作，並在需要決策或批准時主動聯繫使用者。本文整理 Dot 的背景、與其他個人 agent 的關係、以 standing brief 與 Custom Rules 為核心的使用作法，並討論其治理議題。

**關鍵詞**：OpenAI Dots、always-on agent、standing brief、Custom Rules、目標委派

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

## 4. 討論

### 4.1 優勢

目標導向適合長期專案；規則治理使自主權可預期；與 ChatGPT、Slack、Teams 整合降低使用摩擦。

### 4.2 限制與風險

- 連結 app 代表 dot 可能在背景讀取並形成記憶，應採最小權限。
- 規則過於模糊會導致 agent 自行擴大範圍；過於嚴格則降低效益。
- 排程與主動研究消耗方案額度，需留意工作量限制。
- 平台間功能不一致，建立入口以桌面為主。

## 5. 結論

Dot 將個人 agent 的使用模式從「下指令」轉變為「寫職責說明與授權規則」。它適合已有 ChatGPT 訂閱、需要長期專案跟進的使用者與團隊。導入成效取決於 brief 的品質與規則的校準，而非單次提示詞。

## 參考文獻

- https://aifrontierpost.com/articles/openai-dots-hands-on-tutorial/
- https://zachdoesai.com/guides/openai-dots/
- https://engerektech.com/en/blog/how-to-use-openai-dots
