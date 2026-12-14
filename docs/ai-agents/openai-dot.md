# Dot（OpenAI Dots）整理與教學

> 更新日期：2026-12-14。Dots 於 2026 年 9 月推出，12 月擴大到更多方案；可用性與額度請以 OpenAI 官方說明為準。

## 一句話定位

Dot 是 OpenAI 在 ChatGPT 裡的 always-on 個人 agent：你給它一個長期目標與責任範圍，它用自己的雲端電腦、瀏覽器與連結的 apps 持續推進，遇到需要決策或批准時再找你。

## 核心概念

- **目標導向**：適合跨天、跨週的專案，而不是一次性問答。
- **Standing brief**：用一份長期說明定義它要盯什麼、去哪找、多久回報、哪些決定屬於你。
- **Custom Rules**：把動作分成可自行執行、預先批准、執行前詢問、交回給你四類。
- **多通道**：可在 ChatGPT、Slack、Teams 等地方與它互動（依方案與設定）。
- **活動檢視**：可查看它正在做什麼、已完成什麼，並暫停排程工作。

## 快速上手

1. 在電腦開啟 chatgpt.com/dots 或 ChatGPT 桌面版，建立你的 dot。
2. 命名並選擇外觀；名稱會成為它的 handle。
3. 先只連結第一個任務需要的 apps，例如郵件、日曆或 Drive。
4. 寫 standing brief：目標、資料來源、回報頻率、完成標準與禁止事項。
5. 設定 Custom Rules，特別是寄送、購買、刪除與對外發布的批准規則。
6. 給一個低風險、可驗證的第一任務，檢查結果後再擴大責任。

## Standing brief 範例

```text
你是我的晨間簡報 dot。
每個工作日早上 8:30，檢查我的日曆與重要郵件。
列出今天會議、每位與會者的最新脈絡、需要我決定的事。
不要寄出任何郵件；需要回覆時只準備草稿。
如果資料來源缺失或過期，直接告訴我，不要猜測。
```

## 適合誰

- 已使用 ChatGPT Plus／Pro，想把長期專案交給 agent 的人
- 需要跨 Slack、Teams 與工作 apps 協作的團隊
- 喜歡用明確規則治理 agent 自主權的人

## 注意事項

- 連結 app 代表 dot 可能在背景讀取並形成記憶，先從最小範圍開始。
- 規則寫得越具體，越能避免它自行擴大任務範圍。
- 排程與主動研究會消耗方案額度，留意每日工作量限制。
- 建立入口與功能依平台不同，手機與桌面版能力可能不一致。

## 參考來源

- https://aifrontierpost.com/articles/openai-dots-hands-on-tutorial/
- https://zachdoesai.com/guides/openai-dots/
- https://engerektech.com/en/blog/how-to-use-openai-dots
