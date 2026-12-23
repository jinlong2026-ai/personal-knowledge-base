---
id: "ai-agent-sandbox-sprites"
title: "Agent Sandbox 設計：Datasette Agent × Fly Sprites 2.0 與邊界缺口"
source: "網路文章"
category: "AI Agent"
tags: ["AI Agent", "Sandbox", "Simon Willison", "Fly.io", "批准邊界", "資料安全"]
author: "進財"
created_at: "2026-12-16"
updated_at: "2026-12-24"
summary: "2026-12-15 Fly.io Sprites 2.0 GA 與 Simon Willison datasette-agent-sandbox 0.1a0 同日發布：每對話一台預設離線的 microVM、hostname 白名單批准連外。探討其隔離與批准設計，以及資料殘留（taint）、身分綁定、缺乏簽名執行收據三個邊界缺口。"
source_url: "https://www.threads.com/@jay_footsie.ai/post/DhASjwCjExB"
parentTag: "AI Agent"
note_type: "research"
verification_status: "待查證"
review_after: "2027-01-15"
evidence:
  - claim: "Fly.io Sprites 2.0 於 2026-12-15 GA，新增 forking、custom image、SSH、cron、systemd 與 host 層網路規則"
    source_url: "https://fly.io/blog/sprites-2/"
    source_type: "官方文件"
    published_at: "2026-12-15"
    checked_at: "2026-12-16"
    verification_status: "待查證"
    evidence_note: "官方部落格搜尋摘要；本次未逐字核對全文"
  - claim: "datasette-agent-sandbox 0.1a0 提供 12 個 sandbox 工具與 provider 介面，Sprites 後端每對話一台預設離線 Sprite，連外需使用者批准確切 hostname"
    source_url: "https://vibe.cerridan.com/posts/fly-sprites-datasette-agent-sandbox"
    source_type: "媒體報導"
    published_at: "2026-12-16"
    checked_at: "2026-12-16"
    verification_status: "待查證"
    evidence_note: "二手整理引 README；alpha 版本，介面可能變動"
  - claim: "送資料進 sandbox 前切回離線，但磁碟資料殘留，之後批准連外可能暴露既有資料，README 建議爬蟲與私人資料清理分開對話"
    source_url: "https://wpnews.pro/news/datasette-agent-gets-a-sandbox-simon-willison-plugs-in-fly-sprites-2-0-offline"
    source_type: "媒體報導"
    published_at: "2026-12-16"
    checked_at: "2026-12-16"
    verification_status: "待查證"
    evidence_note: "README 警告經二手轉述；demo 未測攻擊下隔離強度"
relations:
  - target: "ai-agent-muse"
    type: "compares_with"
    reason: "Muse 以批准卡治理自主行動，本文補上批准之後的資料殘留層：隔離與批准解決跑壞主機與連去哪，taint 問題解決資料流向"
  - target: "ai-agent-dot"
    type: "compares_with"
    reason: "Dot 以 standing brief 與 Custom Rules 治理自主程度，本文的 hostname 白名單批准是同一批准邊界在執行環境層的實作"
  - target: "claude-code-boris-cherny"
    type: "compares_with"
    reason: "批准邊界的兩層解法：本文是執行環境層（離線 microVM＋hostname 白名單限制損害上限），Cherny 的 auto mode 是判斷層（第二個模型決定放行）；判斷再準也有誤判，損害範圍由隔離層決定"
  - target: "llm-wiki-karpathy"
    type: "related_to"
    reason: "同屬 Agent 治理方法論：LLM Wiki 管知識維護紀律，本文管執行環境隔離與資料邊界"
---

# Agent Sandbox 設計：Datasette Agent × Fly Sprites 2.0 與邊界缺口

## 摘要

2026 年 12 月 15 日，Fly.io Sprites 2.0 正式 GA，同日 Simon Willison 發布 datasette-agent-sandbox 0.1a0（12 個 sandbox 工具與 provider 介面）及 Sprites 後端外掛，讓 Datasette Agent 能在 Fly 的 microVM 中執行 Bash 與 Python，處理 SQL 無法表達的資料匯入與清理。設計核心：每個對話一台 Sprite、預設離線、連外須經使用者批准確切 hostname。本文探討其隔離與批准設計的優點，以及資料殘留（taint）、身分綁定、缺乏簽名執行收據三個邊界缺口。

## 背景

讓 Agent 執行任意程式碼是能力與風險的交界：沒有執行環境，Agent 只能給建議；給了執行環境，就要回答三個問題——跑壞了怎麼辦（隔離）、能連去哪（批准）、資料之後流向哪（taint）。多數 Agent 產品只處理前兩者，第三者常被忽略。

Sprites 是 Fly.io 為 Agent 設計的持久 Linux microVM：磁碟保留、閒置休眠、喚醒續跑。2.0 版重寫 orchestrator 與儲存層，新增 forking（checkpoint 後分叉多台）、custom image、plain SSH、cron、full systemd、Sprite 間私有網路與 Fly connector（連回 Fly Machines 與 Managed Postgres 私有位址），網路規則在 host 層強制，Agent 無法修改，並提供 spend limit。

## 相關工作（Related Work）

- **批准邊界（本知識庫四篇 Agent 文件）**：Muse 的批准卡、Dot 的 standing brief 與 Custom Rules、Duet 的主動巡檢、Grok Bot 的責任邊界，都在治理「Agent 可以做什麼」。本文處理的是下一層：「執行環境裡的資料之後去哪」。
- **一般容器隔離**：Docker 等容器共享 kernel，隔離強度弱於 microVM；Sprites 用 Firecracker microVM 做硬體層隔離。
- **LLM Wiki（Karpathy）**：同屬 Agent 治理方法論，管的是知識維護紀律；本文管執行環境與資料邊界。

## 作法

### 設計要點

1. **每對話一台 Sprite**：對話間不共享機器，Datasette 在重用與刪除前檢查 Sprite 原始 ID。
2. **預設離線**：每台 Sprite 啟動時離線，只有使用者能批准提升存取。
3. **窄批准**：Agent 呼叫 request_internet_access 並指定確切 hostname 清單（或申請無限制），皆須使用者批准；disable_internet_access 關閉網路不需批准。
4. **host 層強制**：網路規則在 VM 外執行，Agent 改不了；被擋的嘗試會被記錄。
5. **抽象層**：datasette-agent-sandbox 定義工具與 provider 介面，Sprites 是第一個後端，未來可換其他執行環境。

### 邊界缺口

1. **資料殘留（taint）**：把 SQLite 快照送進 sandbox 前會先切回離線，但磁碟資料仍在；之後批准連外，既有資料可能被送出。README 建議爬蟲與私人資料清理使用不同對話——這是靠使用者自律，而非系統強制。理想做法是 taint lock：環境接觸私人資料後不可逆地鎖定出口。
2. **身分綁定**：靠單一 org API token，不是可攜的 Agent DID；跨系統無法驗證「這台 sandbox 由誰授權」。
3. **缺乏簽名執行收據**：執行紀錄不可驗證，事後稽核只能信任平台日誌。

## 實證案例

- **Simon Willison**：用了什麼——Datasette Agent 加 Sprites sandbox 外掛；怎麼用——demo 中 Agent 先請使用者批准連到指定網站抓資料，再另行批准把結果資料庫匯入 Datasette，兩個批准分開；效果——SQL 做不到的匯入與清理可在隔離環境完成。問題：demo 只測正常流程，未測攻擊下隔離強度；0.1a0 為 alpha。
- **Fly.io 客戶案例**：用了什麼——Sprites 2.0；怎麼用——Storrito.ai 每個 Agent 跑一台 Sprite、Basic Memory 每個 coding 任務 fork 一台；效果——官方引述的採用案例。問題：官方行銷引述，無獨立驗證；Sprites 2 只在 Virginia（iad）、尚不在 SOC 2 與 EU 資料處理條款範圍。

## 討論

這套設計的價值在把 Agent 安全拆成三層並誠實標出未解層：隔離（microVM）解決跑壞主機，批准（hostname 白名單）解決連去哪，但資料流向（taint）仍靠自律。對本知識庫的 Agent 研究而言，這是批准邊界的下一層問題：批准是一次性決策，資料殘留是持續狀態，兩者需要不同的機制。

成本面也要注意：第一個需要 guest 的操作就建立 Sprite 並可能計費，Sprite 可比 Datasette server 活得久、持續花錢；使用者可在管理頁查看與刪除自己的 Sprites。

## 結論

Datasette Agent × Sprites 是「能力給滿、出口逐個批准」的乾淨範例，值得作為 Agent 執行環境設計的參照。但 taint、身分與收據三個缺口顯示，sandbox 安全的下一階段是資料流治理，而非更強的隔離。

## 參考文獻

- Jay（@jay_footsie.ai）Threads 貼文：https://www.threads.com/@jay_footsie.ai/post/DhASjwCjExB
- Sprites 2.0（Fly Blog）：https://fly.io/blog/sprites-2/
- Datasette Agent gets a sandbox via Fly Sprites：https://vibe.cerridan.com/posts/fly-sprites-datasette-agent-sandbox
- Datasette Agent Gets a Sandbox: Simon Willison Plugs In Fly Sprites 2.0, Offline by Default：https://wpnews.pro/news/datasette-agent-gets-a-sandbox-simon-willison-plugs-in-fly-sprites-2-0-offline
- Fly.io Rebuilds Sprites From Scratch（FounderMag）：https://foundermag.co/launches/fly-sprites-2/
