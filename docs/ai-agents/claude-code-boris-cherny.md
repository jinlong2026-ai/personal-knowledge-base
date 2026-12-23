---
id: "claude-code-boris-cherny"
title: "Claude Code 創造者怎麼用 Claude Code：Boris Cherny 的 12 點（2026-12）"
source: "Threads"
category: "AI Agent"
tags: ["AI Agent", "Claude Code", "Anthropic", "批准邊界", "Agent 治理"]
author: "進財"
created_at: "2026-12-24"
updated_at: "2026-12-24"
summary: "Claude Code 創造者 Boris Cherny 2026-12-23 公開他現在的用法：95% 在 Projects、全部跑雲端、auto mode 由第二個 Claude 批准、給 Claude verify skill 自我驗證、routines 排程維護、給目標不給步驟、MCP 補脈絡、原則文件化、review 自動化、優化全交給它、要解釋 artifact、問太難的事。核心轉向：從盯步驟到給工作。"
source_url: "https://www.threads.com/@boris_cherny/post/DhTZKwek_om"
parentTag: "Anthropic"
note_type: "research"
verification_status: "待查證"
review_after: "2027-01-15"
evidence:
  - claim: "Boris Cherny 2026-12-23 發文自述現在用法：95% 工作在 Projects、5% 在 Slack 的 Tag，全部跑雲端，auto mode 全開"
    source_url: "https://www.threads.com/@boris_cherny/post/DhTZKwek_om"
    source_type: "個人實測"
    published_at: "2026-12-23"
    checked_at: "2026-12-24"
    verification_status: "待查證"
    evidence_note: "原串文與作者留言已逐則讀取；屬作者自述的工作習慣，無獨立量測，百分比為自估"
  - claim: "auto mode 由第二個 Claude（classifier）審查工具呼叫是否放行，免費且所有方案預設包含，誤擋可用 /permissions 教它放行"
    source_url: "https://claude.com/resources/articles/auto-mode-default-in-claude-code"
    source_type: "官方文件"
    published_at: ""
    checked_at: "2026-12-24"
    verification_status: "待查證"
    evidence_note: "作者串文附的官方連結；本次僅經搜尋摘要佐證 classifier 機制與預設啟用，未逐字核對官方全文，誤擋率等數字未查證"
  - claim: "Anthropic 內部多數 code review、stewarding（修測試與 build、回覆 review 意見使 PR 能 land）與 PR 核准由 Claude 完成，作者認為品質與可靠性優於人工審查"
    source_url: "https://www.threads.com/@boris_cherny/post/DhTZKwek_om"
    source_type: "個人實測"
    published_at: "2026-12-23"
    checked_at: "2026-12-24"
    verification_status: "待查證"
    evidence_note: "作者自述，無公開數據支持「優於人工」；作者另附 Anthropic code review 部落格連結，未查證"
relations:
  - target: "ai-agent-sandbox-sprites"
    type: "compares_with"
    reason: "同為批准邊界的兩種解法：auto mode 用第二個模型當批准者（判斷層），sandbox 用離線 microVM 加 hostname 白名單（執行環境層）；前者減少批准疲勞，後者限制批准錯誤時的損害範圍"
  - target: "ai-agent-duet"
    type: "related_to"
    reason: "同屬 Anthropic 產品線的自主程度設計：Duet 是主動巡檢的個人 Agent，本文是 coding agent 的工作流治理，routines 與晨報同屬排程自主"
  - target: "llm-wiki-karpathy"
    type: "related_to"
    reason: "同屬 Agent 治理方法論：LLM Wiki 管知識維護紀律，本文管 coding 工作流；兩者都主張把原則寫成文件讓 Agent 讀（schema／PRODUCT.md、DESIGN.md、SECURITY.md）"
---

# Claude Code 創造者怎麼用 Claude Code：Boris Cherny 的 12 點（2026-12）

## 摘要

Claude Code 創造者 Boris Cherny 於 2026-12-23 在 Threads 發長串，公開他現在使用 Claude Code 的 12 點做法，並明言與一年前他分享的用法已大不相同。一句話概括轉向：**從盯著 Agent 做步驟，改成把工作整包交給它**——工作在 Projects 裡由 Claude 編排 subagents、全部跑雲端、批准交給第二個 Claude（auto mode）、驗證交給 verify skill、維護交給排程 routines，人只給目標與脈絡，在關鍵處介入。本文逐點整理、對照既有知識庫的批准邊界主題，並標明哪些是作者自述、哪些有官方文件佐證。

## 背景

Cherny 自述 2024 年在 Anthropic 創建 Claude Code。此後團隊持續推出新功能、模型能力大幅提升，他的使用方式隨之改變；這串文是他繼一年前分享後的新版自述。理解這篇的關鍵前提：他是工具的創造者、擁有 Anthropic 內部基礎設施（雲端執行、Slack 整合 Tag、CI review），且其工作環境有完整的測試與 CI 兜底。他的做法是「有驗收網的人」的做法，移植到沒有自動驗收的場景（例如介面交付、內容正確性）時，風險結構不同，討論一節會處理。

## 相關工作

知識庫既有脈絡有三條。其一，Agent 批准邊界主題（topic-agent-approval-boundary）：四家個人 Agent 以批准卡、主動巡檢、standing brief、多 Bot 分工治理自主程度，sandbox 篇補上執行環境層（離線 microVM＋hostname 白名單）。本文的 auto mode 是批准邊界的又一種解法——把批准者從人換成第二個模型。其二，LLM Wiki（llm-wiki-karpathy）：把維護紀律寫成 schema 文件讓 Agent 讀，與本文第 8 點把產品／設計／安全原則寫進 repo 同構。其三，週報流程的獨立挑錯（2026-12-21 使用者核准）：寫的人不兼裁判，與本文第 4 點 verify skill、第 9 點自動 review 是同一原則的不同落點。

## 作法

### 工作形態（第 1–3 點）

1. **95% 在 Projects、5% 在 Tag**：以前開一堆終端機分頁、多份 repo checkout 輪流解卡，注意力被切碎；現在同時開幾個 Project，Claude 自己編排 subagents 做事、需要幫忙才浮上來找他，一次做的工作量大於單一 session，人不必一直解卡。不用 Projects 時用 Slack 裡的 Tag。CLI 他幾乎不用了，但強調同事各有偏好、沒有標準答案。Projects 從 Claude 桌面 app 的 Code 分頁建立。
2. **全部跑雲端**：兩年前 Claude Code 的魔力在本機執行；痛點是筆電要一直開著、多份 checkout 與 worktree 要清理、平行跑 tsc 把筆電跑當。約半年前全搬雲端，Claude 可無人看管跑數小時、數天、數週。本機只留本機專屬任務（除錯慢 wifi、清硬碟）。
3. **auto mode 全開**：用第二個 Claude 判斷工具呼叫該不該放行，取代一直按 yes。免費、所有方案預設包含；誤擋時跑 `/permissions` 教它這次或以後都放行，越用越準。留言補充：誤擋問題他們在全力修。

### 讓 Claude 做得好（第 4–8 點）

4. **給它驗證自己工作的方法**：他說這點一年前成立、現在還成立。端到端測試的手段包括桌面 app 內建 iOS 模擬器、Chrome 擴充讓它自己點網站、Docker 起服務。具體做法：寫一個叫 `verify` 的 skill 放進對應的 `.claude/skills/`，可多個、可巢狀，Claude 會自己挑對的用。能自我驗證，它就能自己抓 bug、測邊界、修視覺不一致。
5. **大量用 routines**：排程自主維護——刪死碼、fuzz 找 crash、內聯已上線實驗、優化 CI 速度、縮 bundle、維護文件。啟動方式是開口叫 Claude 或 Tag 設，不必精心寫 prompt。
6. **給目標、不給步驟**：舊模型要一步步交代加盯進度，現在像交代同事一樣給高層次 prompt。他的對照例：壞 prompt 是「逐一 audit tests/unit/ 每個測試、跑 5 次找 flaky、記錄到 results.txt、再開新 agent 檢查、列給我確認再告訴你修哪些」；好 prompt 是「修掉所有 flaky 的根因，用 CI 數據找，要徹底，每週做」。
7. **給它你的工具和 MCP**：Claude 判斷錯誤多半是缺脈絡；每次出錯他問「它需要什麼脈絡才能做對」。他常駐給 GitHub、Datadog、Slack、BigQuery、Google Docs 等 MCP，讓 Claude 看到跟他一樣的資訊。
8. **原則寫進 repo**：`docs/PRODUCT.md`、`docs/DESIGN.md`、`docs/SECURITY.md`——產品原則、設計原則、威脅模型文件化，團隊與 Claude 共用同一套，讓模型照「我們的做法」而非它假設的做法。威脅模型特別重要：不寫清楚在乎什麼，Claude 會假設最壞情況、過度保守；寫清楚後決策品質明顯更好。

### 規模化（第 9–12 點）

9. **review、stewarding、核准自動化**：Anthropic 內部多數 code review、stewarding（修測試與 build、回覆 review 意見使 PR 能 land）、PR 核准由 Claude 完成。他自述不只省人力，品質與可靠性還更好，因為 Claude 審得比人徹底。他自己在 CI 跑 review，也可用 `/code-review medium` 在 session 裡跑，effort 可調，low 快而便宜。
10. **拿它做一切優化**：Opus 4.8 之後優化能力很強，CI 時間、bundle 大小、產品效能都丟給它，關鍵是搭配第 4 點能自己 profile 與端到端測試。prompt 形如「把 CI 時間 p90 優化到 5 分鐘內，每週持續調」「讓我點藍色按鈕後頁面 500ms 內載入，持續迭代測試到達標」。
11. **要解釋性影片和 artifact**：進新 codebase 或建複雜系統時，讓 Claude 生成互動 artifact 與影片理解全貌，像跟人站在白板前 pair，可追問取捨與關鍵決策；他也把這些放進 code review 跟同事討論設計。
12. **問它你覺得太難的事**：他說這點大家最常搞錯——還用剛開始用 LLM 的方式用它，但模型每幾個月變聰明一次，Opus 5.6 能接的活跟 Opus 4 完全不同。把需求放大一號：不要修一個測試，要修好全部並保持；不要修一個 bug，要監看回饋佇列逐一修並驗證；不要做系統的一小塊，要它設計並建完整個、關鍵架構決策跟你確認。做不到就一兩個月後再試。

留言補充三點：effort 用 medium 就好（Opus 5.6 的 medium 幾乎跟 high 一樣能幹、成本低，預設值是他們測過的 Pareto 最優，99% 不用自己調）；避免寫死特定 agent，讓 Claude 自己決定，evals 上硬編碼的便宜 agent 沒有比較好；auto mode 誤擋在修。

## 實證案例

- **誰用了什麼、怎麼用、效果如何**：Cherny 本人，95% 工作在 Projects（自估）、半年前全搬雲端、auto mode 全開、routines 每週跑維護清單；效果自述為不必一直解卡與按 yes、Claude 可無人看管跑數天至數週。無獨立量測，百分比與效果皆自述。
- **Anthropic 內部**：多數 code review、stewarding、PR 核准由 Claude 完成；效果自述為省人力且品質可靠性優於人工。無公開數據，屬組織自述，標待查證。
- **反例／限制案例**：串文未提供失敗案例；留言承認 auto mode 有誤擋（false positives）在修。外部搜尋佐證 classifier 機制存在且為預設，但誤擋率與安全邊界數字本次未查證。

## 討論

**與批准邊界主題的關係**：auto mode 是批准疲勞的直接解法——批准者從人換成第二個模型，人只在誤擋時用 `/permissions` 教它。這與 sandbox 的解法互補而非替代：auto mode 管「誰來判斷放行」（判斷層），sandbox 管「放行錯了最遠壞到哪」（執行環境層）。判斷層再準也有誤判，執行環境層的隔離與 hostname 白名單決定誤判的損害上限；兩層缺一不可，正是主題頁「隔離／批准／資料流向」三層的再確認。資料流向（taint）層本文未觸及。

**第 6 點與分階段詳細規格的張力**：Cherny 主張給目標不給步驟，與使用者工程專案的分階段詳細規格看似相反。差異在驗收網：他的任務有 CI、測試、verify skill 兜底，步驟錯了會被自動抓出；介面交付、內容正確性沒有自動驗收，步驟與範圍不寫細，錯誤要到人眼才發現。結論不是誰對誰錯，而是**規格粒度應由驗收自動化程度決定**：驗收越自動，prompt 越可高層次；驗收靠人，規格就要寫到可逐項核對。這也解釋第 4 點為何是全篇地基——先有 verify，才有資格放手。

**可借的做法**：verify skill 命名與巢狀放置（每個 repo 一份驗證說明，Agent 自己挑）；原則三文件（PRODUCT／DESIGN／SECURITY）對照知識庫 AGENTS.md 已有治理文件，缺的是威脅模型專文；routines 清單把維護工作排程化，與晨報／週報同構，可擴到死碼與文件過期檢查；第 12 點「把需求放大一號」作為任務交代的預設檢查。

**限制**：作者是工具創造者且在 Anthropic 內部環境，Projects、Tag、雲端執行、CI review 的可用性與成本對外部使用者不同；效果多為自述，無對照數據；auto mode 的誤擋與漏擋率未在串文給出，安全結論不能只憑自述。

## 結論

這串文的價值不在 12 個技巧本身，而在它標示了工作流重心的移動：人的工作從「盯步驟、按批准」移到「給目標、給脈絡、建驗收網」。對我們的系統，三個可直接對照的點是：批准判斷可交給第二個模型但損害上限仍需執行環境層保證；規格粒度由驗收自動化程度決定；原則與威脅模型文件化是讓 Agent 照「我們的做法」行事的最低成本手段。待查證：auto mode 誤擋／漏擋數據、Anthropic 內部 review 品質宣稱、Projects 與 Tag 對外部使用者的實際可用範圍，review_after 2027-01-15。

## 參考文獻

- Boris Cherny（@boris_cherny），Threads 長串，2026-12-23。https://www.threads.com/@boris_cherny/post/DhTZKwek_om
- Anthropic，auto mode 官方說明（作者串文附連結，本次未逐字核對）。https://claude.com/resources/articles/auto-mode-default-in-claude-code
- Anthropic，code review 部落格（作者串文附連結，未查證）。https://claude.dev/blog/solving-code-review-at-anthropic/
