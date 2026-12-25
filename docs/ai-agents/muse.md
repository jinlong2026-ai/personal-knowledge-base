---
id: "ai-agent-muse"
title: "Muse（Meta）整理與教學"
source: "網路文章"
category: "AI Agent"
tags: ["Muse", "Meta", "AI Agent", "教學"]
author: "進財整理"
created_at: "2026-12-14"
updated_at: "2026-12-25"
summary: "Meta 的個人 AI agent：用雲端電腦、瀏覽器與連結服務實際把事情做完，重要動作先批准。"
source_url: "https://github.com/jinlong2026-ai/personal-knowledge-base/blob/main/docs/ai-agents/muse.md"
parentTag: "Meta"
note_type: "research"
verification_status: "待查證"
review_after: "2027-01-15"
evidence:
  - claim: "Muse 為 Meta 個人 AI agent，具雲端電腦、瀏覽器與連結服務，重要動作先批准"
    source_url: "https://www.wsj.com/tech/personal-tech/meta-muse-ai-agent-review-ab956101"
    source_type: "媒體報導"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "已查證"
    evidence_note: "媒體一週實測支持任務執行與批准機制；價格方案變動快，需定期重查。來源發布日期未確認，補齊前維持待查證。"
  - claim: "權限邊界案例：拒絕 Messages 存取後仍出現訊息同步爭議"
    source_url: "https://agentmsgr.com/blog/meta-muse-review/"
    source_type: "個人實測"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "待查證"
    evidence_note: "單一作者報導，未取得 Meta 官方原始說明，標待查證"
relations:
  - target: "ai-agent-duet"
    type: "compares_with"
    reason: "同為個人 agent，Muse 強調消費端日常任務，Duet 強調主動巡檢與晨報，適合對照自主程度與批准設計"
  - target: "ai-agent-dot"
    type: "compares_with"
    reason: "兩者皆以長期目標與批准機制治理自主權，入口生態系不同（Meta App 對 ChatGPT）"
  - target: "ai-agent-sandbox-sprites"
    type: "compares_with"
    reason: "反向對照（2026-12-25 週報修復單向關係）：Muse 以批准卡治理自主行動，sandbox 補上批准之後的資料殘留（taint）層"
  - target: "generative-ai-guardrails-learning-pnas"
    type: "compares_with"
    reason: "反向對照（2026-12-25 週報修復單向關係）：批准卡是產品版出口設限，PNAS 的 Tutor 護欄是學習版批准卡，能力給滿但出口設限"
---
# Muse（Meta）個人 AI Agent：背景、相關工作與使用方法

> 更新日期：2026-12-15（證據紀錄試行：重要主張與來源見 Front Matter evidence；無原始證據者標待查證，產品資訊於 2027-01-15 前重新查證）。本文整理公開資料，方案與功能請以官方頁面為準。

## 摘要

Muse 是 Meta 推出的個人 AI agent。與以問答為主的聊天機器人不同，Muse 的設計目標是「把事情做完」：它擁有雲端電腦與瀏覽器，可連結使用者的郵件、日曆、社群與工作服務，在批准機制下執行寄信、排程、研究、購物與文件製作等任務。本文整理 Muse 的背景、與其他個人 agent 的關係、實際使用作法，並討論其適用情境與限制。

**關鍵詞**：Muse、Meta、個人 AI agent、任務自動化、批准機制

![Muse from Meta App 介面](https://vashgolos.net/photo/ai/88839_0.jpg)

*圖 1：Muse from Meta App。圖片來源：[vashgolos.net](https://vashgolos.net/news/88839)。*

## 1. 背景

### 1.1 從聊天機器人到個人 agent

傳統聊天機器人的互動模式是「使用者提問、模型回答」，執行權仍在使用者手上。個人 agent 則進一步取得工具與環境：它能開啟瀏覽器、操作連結服務、保存記憶，並在使用者離線時持續工作。2026 年下半年，Meta、OpenAI、Anthropic 與 xAI 先後推出此類產品，顯示競爭焦點已從模型能力轉向「代理執行」與「信任治理」。

### 1.2 Muse 的定位

Muse 於 2026 年 9 月推出，定位為面向一般使用者的個人 agent，並於 12 月在台灣等市場提供服務。使用者可用 Meta 帳號登入，替 agent 命名與設定個性。Meta 的區分是：Meta AI 負責回答與查資訊，Muse 負責完成任務。

### 1.3 核心設計

- **專屬雲端電腦**：每個使用者有自己的虛擬電腦與瀏覽器，可執行多步驟工作。
- **連結服務（connectors）**：連結 Gmail、日曆、GitHub 等服務後，agent 才能讀取與操作對應資料。
- **記憶與個人化**：記住偏好、關係與長期目標，減少重複說明。
- **批准機制**：寄送、購買、刪除等重要動作先請使用者確認。

![四大個人 AI Agent 定位比較](https://jinlong2026-ai.github.io/personal-knowledge-base/docs/ai-agents/images/agent-comparison.svg)

*圖 2：四大個人 AI Agent 定位比較（進財繪製）。*

## 2. 相關工作（Related Work）

### 2.1 OpenAI Dot

Dot 內建於 ChatGPT，強調長期目標與 standing brief，並以 Custom Rules 治理自主權。相較之下，Muse 更強調日常事務與 Meta 生態系整合，並提供免費方案降低進入門檻。

### 2.2 Anthropic Claude Duet

Duet 強調主動巡檢與晨間簡報，先準備工作再請使用者批准。Muse 則同時涵蓋生活事務與工作任務，互動入口包含 App、網頁與訊息平台。

### 2.3 xAI Grok Bot

Grok Bot 採用多 Bot 架構，每個 Bot 負責單一職責，共用一台雲端電腦。Muse 則以單一個人 agent 為中心，強調記憶連續性與個人化關係。

### 2.4 小結

四者共享「雲端電腦＋連結服務＋批准機制」的基本架構，差異主要在入口生態系、自主程度與目標使用者。Muse 的差異化在於消費端定位與免費起步。

## 3. 作法（使用方法）

### 3.1 初始設定

1. 下載 Muse App 或開啟 muse.ai，用 Meta 帳號登入。
2. 替 agent 命名、設定個性，說明你的工作、偏好與長期目標。
3. 先連結一個最需要的服務，例如 Gmail；權限從最小範圍開始。

### 3.2 任務委派原則

給目標，不給步驟。一個好的委派包含四個要素：

- **目標**：想要的結果是什麼。
- **範圍**：可以看哪些資料、不要碰哪些。
- **完成標準**：交付格式與品質要求。
- **批准界線**：哪些動作必須先問。

範例：「整理我過去 24 小時的重要郵件，列出需要回覆的與帳單到期日，不要寄出任何信。」

### 3.3 進階應用

- **收件匣治理**：先分析分類與數量，確認範圍後再封存促銷、舊通知等低價值郵件。
- **排程工作**：把重複任務變成每日晨間簡報或每週回顧。
- **知識管理**：貼上文章或 Threads 貼文，由 agent 摘要、分類、打標籤並更新網站。
- **開發協作**：讀寫 GitHub repo、建立網站、修正問題並部署。

![Muse 工作流程](https://jinlong2026-ai.github.io/personal-knowledge-base/docs/ai-agents/images/muse-workflow.svg)

*圖 3：Muse 從目標委派到批准交付的工作流程（進財繪製）。*

## 4. 實證案例：誰用了、怎麼用、效果如何

以下案例來自公開的實測報導，呈現方式統一為「使用者／情境 → 怎麼用 → 效果與問題」。

### 4.1 Daniel Howley（Yahoo Finance 科技編輯）：搬家與日常協調

- **怎麼用**：把搬家需求交給 Muse，請它聯絡當地搬家公司取得報價；另外請它規劃約會晚餐，並操作 Yahoo Fantasy Football 帳號調整陣容。
- **效果**：Muse 聯絡了 4 家搬家公司，其中 2 家約 2 分鐘內回電，其餘以郵件回覆；約會餐廳透過 OpenTable 成功訂位；Fantasy Football 成功提出 waiver claim 並在通過後換上先發。
- **解讀**：協調型任務（聯絡、比價、訂位、跨服務操作）是 Muse 表現最穩定的類型。

### 4.2 Lisa Eadicicco（CNN）：搬家週與旅行規劃

- **怎麼用**：請 Muse 製作搬家打包計畫、寄信給朋友討論 Cape May 旅行，並把朋友回覆的餐廳建議整理成文件。
- **效果**：產出逐日打包排程；朋友的餐廳清單被整理成附替代選項的 Google Doc；週五約會晚餐也成功訂位。
- **解讀**：把「郵件往返 → 文件整理」的鏈路自動化，是明顯省時點。

### 4.3 WSJ 記者一週實測：帳單、購物與托育預約

- **怎麼用**：連結收件匣與日曆後，Muse 主動找出未付帳單；記者請它尋找兒童腳踏車座椅雨披的美國零售商、在 Facebook Marketplace 找白噪音機，並操作複雜的托育預約平台。
- **效果**：找到被遺忘的牙醫帳單；雨披找到加州替代品並載入結帳頁，付款前停下請使用者處理；Marketplace 找到附近便宜選項並草擬取貨訊息；托育預約在記者吃午餐時完成，並主動提議加入 Google Calendar。
- **問題**：詢問健身房推薦優惠時，給了完全不同海岸、不同健身房的促銷，顯示事實核查仍不可省。

### 4.4 Jason Aten（Inc. 專欄作者）：權限風險案例

- **怎麼用**：作者拒絕給 Muse 存取 Messages。
- **效果／問題**：據其報導，Mac App 後來仍同步了超過 187,000 列訊息紀錄。Meta 說明讀取 Messages 需要 macOS Full Disk Access 且 connector 開啟。
- **解讀**：連結服務與系統權限的邊界必須逐項確認，這是導入個人 agent 最重要的治理課題。

### 4.5 案例小結

| 任務類型 | 表現 | 代表案例 |
| --- | --- | --- |
| 聯絡、比價、訂位 | 穩定 | Howley 搬家報價、約會訂位 |
| 規劃與文件整理 | 穩定 | Eadicicco 打包計畫、旅行文件 |
| 購物結帳 | 可行但需批准 | WSJ 雨披、Marketplace |
| 事實型查詢 | 需驗證 | WSJ 健身房優惠錯誤 |
| 權限邊界 | 需治理 | Aten Messages 同步爭議 |

## 5. 討論

### 5.1 優勢

免費起步、入口多元、能處理生活與工作混合任務，是 Muse 的主要優勢。批准機制與活動紀錄有助於建立信任。

### 5.2 限制與風險

- 連結服務越多，權限與隱私風險越高，應採最小權限原則。
- 公開 repo 或公開網頁中的內容任何人都看得到，私人資料不可放入。
- agent 可能誤判重要性或產生錯誤，金額、日期、收件人等關鍵資訊仍需驗證。

## 6. 結論

Muse 代表個人 agent 從「回答」走向「執行」的消費端方案。有效使用它的關鍵不在提示詞技巧，而在清楚的目標、適當的連結範圍與批准界線。建議從單一低風險任務開始，逐步擴大到排程與長期目標。

## 參考文獻

- https://www.vista.tw/en/blog/meta-muse-ai-agent-taiwan-guide
- https://aifieldreport.com/stories/meta-muse-getting-started
- https://neatread.net/your-next-ai-assistant-duet-vs-dots-vs-muse-vs-grok
- https://dev.to/beatapi/meta-muse-in-13-real-world-tests-what-to-delegate-what-to-verify-3hlh
- https://www.wsj.com/tech/personal-tech/meta-muse-ai-agent-review-ab956101
- https://agentmsgr.com/blog/meta-muse-review/
