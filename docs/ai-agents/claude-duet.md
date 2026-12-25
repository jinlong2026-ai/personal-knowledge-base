---
id: "ai-agent-duet"
title: "Claude Duet（Anthropic）整理與教學"
source: "網路文章"
category: "AI Agent"
tags: ["Claude Duet", "Anthropic", "AI Agent", "教學"]
author: "進財整理"
created_at: "2026-12-14"
updated_at: "2026-12-25"
summary: "Anthropic 的主動式工作 agent：定期巡檢郵件與日曆、送晨間簡報、先準備工作再請你批准。"
source_url: "https://github.com/jinlong2026-ai/personal-knowledge-base/blob/main/docs/ai-agents/claude-duet.md"
parentTag: "Anthropic"
note_type: "research"
verification_status: "待查證"
review_after: "2027-01-15"
evidence:
  - claim: "Claude Duet 主動巡檢並提供晨間簡報，跨工具追蹤承諾"
    source_url: "https://www.xda-developers.com/let-claude-duet-take-over-my-daily-routine-for-a-week/"
    source_type: "媒體報導"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "已查證"
    evidence_note: "一週實測支持主動巡檢；緊急程度誤判案例見正文。來源發布日期未確認，補齊前維持待查證。"
  - claim: "日本使用者兩日實測 Duet 日常流程"
    source_url: "https://note.com/saooooto/n/ncda7138d9ab7?hl=en"
    source_type: "個人實測"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "待查證"
    evidence_note: "個人自述，樣本小，效果不可外推。來源發布日期未確認，補齊前維持待查證。"
relations:
  - target: "ai-agent-grok-bot"
    type: "compares_with"
    reason: "Duet 以單一 agent 主動巡檢降低設定成本，Grok Bot 以多 Bot 分工換取組裝自由度"
  - target: "ai-agent-muse"
    type: "compares_with"
    reason: "反向對照（2026-12-25 週報修復單向關係）：Duet 強調主動巡檢與晨報，Muse 強調消費端日常任務與逐動作批准卡"
---
# Claude Duet（Anthropic）主動式工作 Agent：背景、相關工作與使用方法

> 更新日期：2026-12-15（證據紀錄試行：重要主張與來源見 Front Matter evidence；無原始證據者標待查證，產品資訊於 2027-01-15 前重新查證）。Duet 於 2026 年 12 月 10 日離開 research preview，方案與地區請以官方頁面為準。

## 摘要

Claude Duet 是 Anthropic 推出的主動式工作 agent。不同於等待指令的聊天介面，Duet 會定期檢查連結的郵件、日曆與工作工具，每天早上送出簡報，主動指出需要注意的事項，並在自己的雲端電腦上先完成準備工作。本文整理 Duet 的背景、與其他個人 agent 的差異、導入作法，並討論其限制。

**關鍵詞**：Claude Duet、Anthropic、主動式 agent、晨間簡報、工作自動化

![Claude Duet 晨間簡報示意](https://www.eesel.ai/_next/image?url=https%3A%2F%2Fwmeojibgfvjvinftolho.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Fblog-research%2Fclaude-duet%2Fimages%2Fclaude-duet-morning-brief-20261022.png&w=1680&q=75)

*圖 1：Claude Duet 晨間簡報示意。圖片來源：[eesel AI](https://www.eesel.ai/blog/claude-duet)。*

## 1. 背景

### 1.1 問題：注意力被行政工作佔據

專業工作者與小企業主的日常常被郵件、會議與跨工具協調切割。傳統 AI 助手需要使用者主動提問，無法在問題發生時即時介入。主動式 agent 的研究問題是：AI 能否在不打擾使用者的前提下，持續監測並預先處理工作？

### 1.2 Duet 的推出

Duet 於 2026 年 10 月以 research preview 形式推出，12 月 10 日正式開放給 Pro、Max、Ultra 與 Team 方案使用者，涵蓋 150 多個國家。它是獨立 App（iOS、Android、Mac 與網頁），沿用既有 Claude 帳號的記憶、skills 與 connectors。

### 1.3 核心設計

- **定期巡檢**：每隔幾小時檢查連結帳號，而非即時串流監控。
- **晨間簡報**：彙整優先事項、隔夜更新與會議準備。
- **Tasks 分頁**：主動發現的可協助事項集中呈現，由使用者決定是否執行。
- **分級批准**：讀取、草擬、準備可自行進行；寄送、付款、簽署、刪除需批准。

![四大個人 AI Agent 定位比較](https://jinlong2026-ai.github.io/personal-knowledge-base/docs/ai-agents/images/agent-comparison.svg)

*圖 2：四大個人 AI Agent 定位比較（進財繪製）。*

## 2. 相關工作（Related Work）

### 2.1 Meta Muse

Muse 偏向消費端日常事務，入口包含訊息平台，並提供免費方案。Duet 則明確定位專業工作者，強調主動提醒與工作準備，入口是獨立 App。

### 2.2 OpenAI Dot

Dot 以長期目標與 Custom Rules 為核心，使用者在 ChatGPT 內委派跨天專案。Duet 的差異在於「agent 先開口」：巡檢與簡報是預設行為，不需使用者先定義每個任務。

### 2.3 xAI Grok Bot

Grok Bot 以多個專職 Bots 與 Routine 排程見長，適合自行組裝流程。Duet 則以單一 agent 與任務建議降低設定成本。

### 2.4 小結

Duet 的差異化不在執行能力本身，而在主動性設計：把「發現工作」也交給 agent，使用者保留批准權。

## 3. 作法（使用方法）

### 3.1 初始設定

1. 使用 Claude Pro、Max、Ultra 或 Team 方案，開啟 Duet App 或 claude.ai/duet。
2. 以既有 Claude 帳號登入，確認記憶與 connectors 已帶入。
3. 先連結郵件與日曆，檢查第一份晨間簡報是否抓到重點。

### 3.2 規則設定

設定 standing rules，明確定義：

- 哪些工作可自行處理（例如草擬回覆、整理文件）。
- 哪些動作一定要批准（寄送、付款、刪除）。
- 什麼時間不要打擾、簡報希望的格式與長度。

### 3.3 日常工作流

1. 早上閱讀簡報，確認當日優先事項。
2. 在 Tasks 分頁審核它建議的工作，接受、調整或忽略。
3. 對草稿與準備好的文件做最後批准。
4. 逐步連結 Slack、Notion、Drive 等工具，擴大巡檢範圍。

### 3.4 指令範例

- 「每天早上 7:30 給我簡報：今天會議、未回郵件、需要我決定的事，各列前三項。」
- 「發現可以自動化的重複工作時，先放進 Tasks 建議我，不要直接執行。」

![Claude Duet 主動巡檢迴路](https://jinlong2026-ai.github.io/personal-knowledge-base/docs/ai-agents/images/duet-loop.svg)

*圖 3：Duet 定期巡檢、晨報與批准迴路（進財繪製）。*

## 4. 實證案例：誰用了、怎麼用、效果如何

### 4.1 saoto（日本使用者，兩日實測）：從連結帳號到主動提案

- **怎麼用**：連結 Gmail 與 Google Calendar 後，幾乎沒有下詳細指令，先觀察 Duet 如何理解自己的工作。
- **效果**：Duet 判斷其行程以定期會議為主，主動提出三項工作：整理 7 件未回覆的邀約並指出時間衝突、製作工具訂閱成本草稿（不知道的數字留空標示，不亂填）、整理進行中任務筆記文件。隔天早上約 8:45 開始收到晨間簡報，彙整當日截止事項、會議與下一步。
- **進階使用**：請 Duet 製作文章說明圖，確認格式後約 3 分鐘在 Figma 完成；後續四項修改要求中，它自行去瀏覽作者的文章並套用相同配色風格。
- **解讀**：主動提案與「不知道就留空」是信任建立的關鍵行為。

### 4.2 XDA 記者（同時是資工學生）：跨工具承諾追蹤

- **怎麼用**：連結 Slack、Asana、郵件與日曆，幾乎不做自我介紹，觀察 Duet 能否自行拼湊工作脈絡。
- **效果**：數分鐘內辨識出使用者同時有學生與科技記者兩條工作線；交叉比對 Slack 對話與 Asana 待辦，找出已承諾事項；發現未回覆的媒體簡報邀約且未排入日曆，拆成個別任務，經批准後開始處理。另建立晨間簡報頁面並設定每天 6:30 自動刷新。
- **解讀**：Tasks 分頁把主動建議與主對話分開，被評為比「在對話裡提醒」更有用。

### 4.3 Allison Johnson（The Verge，一週實測）：忙碌週的把關與誤判

- **怎麼用**：在出差與截稿最忙的一週，連結工作郵件、日曆、Google Docs 與 Slack。
- **效果**：發現週一 11:00 會議與 11:45 航班衝突；注意到年終選品表只填了 5 項中的 4 項；發現即將休假會讓另一篇稿只剩幾天可寫，主動提出解法、提議更新與編輯共用的週記文件，並草擬 Slack 訊息。
- **問題**：把一封語氣暗示「沒有硬截止」的郵件誤判為緊急，清晨就催促處理，也沒注意到編輯所在時區才早上 7 點。評測形容它「有點神經質」：擅長抓漏洞，但判斷急迫性的拿捏不穩。
- **解讀**：跨來源交叉核對是 Duet 的強項；語氣與急迫性判斷是主要弱點，需要使用者回饋校準。

### 4.4 案例小結

| 能力 | 表現 | 代表案例 |
| --- | --- | --- |
| 主動發現待辦 | 強 | saoto 7 件未回邀約、XDA 承諾追蹤 |
| 跨工具交叉核對 | 強 | Johnson 會議與航班衝突 |
| 產出文件與圖表 | 強 | saoto Figma 圖 3 分鐘完成 |
| 急迫性判斷 | 不穩 | Johnson 截止誤判 |
| 不確定資訊處理 | 良好 | saoto 訂閱成本留空標示 |

## 5. 討論

### 5.1 優勢

沿用 Claude 既有資產降低導入成本；主動巡檢能減少使用者自行追蹤的負擔；分級批准兼顧效率與控制。

### 5.2 限制與風險

- 與 Claude 共用方案用量，背景工作也會消耗額度。
- 定期巡檢不是即時監控，兩次檢查之間可能錯過新訊息。
- 主動建議可能誤判重要性，初期需要使用者回饋校準。
- Team 方案涉及自動啟用與管理員政策，組織導入前應先確認。

## 6. 結論

Duet 把個人 agent 的互動模式從「問答」推進到「巡檢與準備」。它最適合郵件與會議密集、已在使用 Claude 的工作者。成功導入的關鍵是先以郵件與日曆驗證簡報品質，再逐步擴大連結範圍與自主權。

## 參考文獻

- https://scalr.sg/blog/claude-duet/
- https://www.aiagentsinfo.com/blog/what-is-claude-duet
- https://www.xda-developers.com/let-claude-duet-take-over-my-daily-routine-for-a-week/
- https://note.com/saooooto/n/ncda7138d9ab7?hl=en
- https://www.quidproquo.cc/posts/ai/2026-11-20-claude-duet-en/
