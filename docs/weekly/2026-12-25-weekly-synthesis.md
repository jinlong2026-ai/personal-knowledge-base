---
id: "2026-12-25-weekly-synthesis"
title: "週報 2026-12-25：先建驗收網，才有資格放手"
source: "週報"
category: "知識管理"
tags: ["週報", "AI Agent", "批准邊界", "知識管理", "研究寫作"]
author: "進財"
created_at: "2026-12-25"
updated_at: "2026-12-25"
summary: "本週（12-21 至 12-25）新增 2 篇：Cherny 的 Claude Code 用法把批准者換成第二個模型，Peyton Jones 的貢獻清單把 Introduction 變成驗收規格。跨主題結論：放手程度由驗收自動化決定——先建驗收網，才有資格給目標不給步驟。AI 輔助學習主題本週無新證據，狀態不變。"
source_url: "https://github.com/jinlong2026-ai/personal-knowledge-base/blob/main/docs/weekly/2026-12-25-weekly-synthesis.md"
parentTag: "知識管理"
note_type: "synthesis"
verification_status: "待查證"
review_after: "2027-01-15"
evidence:
  - claim: "Cherny 自述 95% 工作在 Projects、全部跑雲端、auto mode 全開由第二個 Claude 批准；Anthropic 內部多數 code review 與 PR 核准由 Claude 完成且品質優於人工"
    source_url: "https://www.threads.com/@boris_cherny/post/DhTZKwek_om"
    source_type: "個人實測"
    published_at: "2026-12-23"
    checked_at: "2026-12-24"
    verification_status: "待查證"
    evidence_note: "作者自述，百分比為自估，無獨立量測；auto mode 機制有官方連結佐證但未逐字核對，誤擋／漏擋率未查證。詳見 claude-code-boris-cherny 篇"
  - claim: "Peyton Jones 主張貢獻應可反駁（refutable）、逐條標明證據章節（forward reference）"
    source_url: "https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/en-us-events-2013summerschool-simon-pj.pdf"
    source_type: "官方文件"
    published_at: ""
    checked_at: "2026-12-25"
    verification_status: "已查證"
    evidence_note: "主張本身已對照 Microsoft Research 託管投影片原文查證；但方法無成效量測，證據等級是專家經驗法則。詳見 paper-introduction-contributions-peyton-jones 篇"
relations:
  - target: "topic-agent-approval-boundary"
    type: "related_to"
    reason: "週報統整本主題本週變化：判斷層（auto mode）加入批准邊界，損害上限仍由執行環境層決定"
  - target: "topic-knowledge-management"
    type: "related_to"
    reason: "週報統整本主題本週變化：主張—證據紀律在讀、寫、存三端同構"
  - target: "topic-ai-assisted-learning"
    type: "related_to"
    reason: "本週無新證據動到此主題，週報只報狀態；其設計深度梯度與本週驗收網結論同屬邊界設計"
  - target: "claude-code-boris-cherny"
    type: "related_to"
    reason: "本週新增篇目之一：給目標不給步驟、verify skill、auto mode 的原始整理"
  - target: "paper-introduction-contributions-peyton-jones"
    type: "related_to"
    reason: "本週新增篇目之一：貢獻可反駁、逐條標證據章節的原始整理"
---

# 週報 2026-12-25：先建驗收網，才有資格放手

> 統整範圍：2026-12-21（週一）至 2026-12-25（週五），從主題層提取議題。本文區分客觀事實、作者觀點與 AI 推論；無法確認者標待查證，不補造來源。

## 本週盤點（事實）

本週新增 **2 篇** Research Note，觸動 3 個主題中的 2 個：

- **12-24**《Claude Code 創造者怎麼用 Claude Code：Boris Cherny 的 12 點》（claude-code-boris-cherny）→ 主題「Agent 批准邊界」連動更新，sandbox 篇補反向 compares_with。
- **12-25**《論文 Introduction 怎麼寫：貢獻要可反駁、逐條標證據（Peyton Jones）》（paper-introduction-contributions-peyton-jones）→ 主題「知識管理方法論」連動更新，Keshav 篇補反向 compares_with。

主題「AI 輔助學習」本週**沒有新文件**：它上次更新是 12-20（週日）CAPE-P 入庫，在上週報之後、本週之前，該變化已寫進主題頁證據梯度（流程護欄僅感知問卷、無成效量測），本週無新證據改動其結論，只報狀態、不硬湊。

盤點時全庫 **20 篇**：**18 篇待查證、2 篇已查證**（使用說明與研究助理協議）；**15 篇 `review_after` 同為 2027-01-15**。本週報入庫後為 21 篇、19 篇待查證、16 篇同日到期（本週報自身亦待查證且 review_after 同日），本週無到期，但集中到期是明確的查證債，值得在 1 月中前拆批。Peyton Jones 篇整體標待查證卻未設 `review_after`，是新篇的一個小缺口。

## 重要發現一：放手程度由驗收自動化決定（跨主題）

本週兩篇表面無關——一篇談 coding agent 工作流，一篇談論文寫法——合讀是同一個原則（AI 推論）：

- Cherny 的地基是第 4 點「給它驗證自己工作的方法」（verify skill、端到端測試、CI）。因為驗收自動，他才有資格第 6 點「給目標、不給步驟」、第 3 點 auto mode 全開、第 12 點「問它太難的事」。
- Peyton Jones 的貢獻清單本質是**驗收規格**：每條貢獻可反駁、標明證據章節；指不出證據的主張，就是論文還沒完成的地方。清單先寫、正文負責證成，跟 verify skill 先寫、Agent 負責通過，結構相同。
- 本週報流程本週新增的獨立挑錯（寫的人不兼裁判）是第三個落點：驗收者與作者分離。

由此得到可操作的判準（AI 推論）：**規格粒度應由驗收自動化程度決定**。驗收越自動，指令越可高層次；驗收靠人眼（介面呈現、內容正確性），規格就要寫到可逐項核對。這也化解了表面矛盾——Cherny「給目標不給步驟」與分階段詳細規格不是誰對誰錯，共同變因是驗收網的完整度；Cherny 的環境有 CI 與測試兜底，沒有驗收網的場景照搬他的放手程度，錯誤要到人眼才發現。

保留意見（事實）：Cherny 的效果數字（95% 在 Projects、review 品質優於人工）全是自述、無公開數據；Peyton Jones 方法無成效量測。原則的結構可信，效果量不可外推，兩篇都維持待查證。

## 重要發現二：批准邊界多了一層，舊缺口沒被填上

主題「Agent 批准邊界」本週的實質變化（事實）：批准的解法從兩層變三層——

| 層 | 解法 | 管什麼 |
| --- | --- | --- |
| 判斷層（本週新增） | auto mode：第二個模型審查工具呼叫放行 | 誰來判斷，解批准疲勞 |
| 執行環境層 | sandbox 離線 microVM＋hostname 白名單 | 放行錯了最遠壞到哪 |
| 資料流向層 | 仍無解，靠使用者自律 | taint：資料殘留後被帶出 |

判斷層再準也有誤判，損害上限仍由執行環境層決定——兩層互補而非替代。Cherny 串文未給誤擋／漏擋率，留言只承認誤擋在修；taint、身分綁定、簽名收據三個舊缺口本週都沒有新證據。主題結論因此是「擴充」而非「改寫」：競爭在批准邊界設計這句話不變，邊界的組成變清楚了。

## 重要發現三：主張—證據紀律在讀、寫、存三端同構

主題「知識管理方法論」本週補上寫作端（事實＋AI 推論）：讀（Keshav 五個 C 抓 contributions）、寫（Peyton Jones 貢獻可反駁並標證據章節）、存（本庫結構化證據綁 source_url 與查證狀態）是同一條紀律——主張必須可檢驗，證據必須可定位。作者寫得越符合 Peyton Jones，讀者與 AI 摘要抽出的碎片越正確；作者寫得含糊，AI 只會把含糊放大。這給「入庫品質決定提取品質」補了上游版本：**原文的貢獻清單品質，決定摘要與知識庫能抽出什麼**。

證據等級要分開看（事實）：Peyton Jones 的主張本身已對照投影片原文查證（已查證），但方法效果無量測；Cherny 的機制有官方連結、效果全自述（待查證）。「主張查證」與「效果查證」是兩件事，本庫的 verification_status 目前把兩者壓在同一個欄位，是可以考慮拆分的粒度問題（AI 推論，待決策，不在本週報代改）。

## 各主題狀態（一句話）

- **Agent 批准邊界**：新增判斷層（auto mode），結論擴充未改寫；taint 等三缺口無新證據，auto mode 誤擋／漏擋率待查證。
- **知識管理方法論**：補上寫作端，主張—證據三端同構成立；Raw 層、log、lint 仍未落地，查證債集中在 2027-01-15（入庫後 16 篇同日到期）。
- **AI 輔助學習**：本週無新證據，設計深度梯度（無護欄 −17%、提示護欄約 0、完整教學法 +0.63 SD、CAPE-P 僅感知）維持不變；程式教育場景直接 RCT 仍缺。

## 實證案例（誰用了什麼、怎麼用、效果如何）

- **Boris Cherny 本人**：用了 Projects＋雲端執行＋auto mode＋verify skill＋routines；把工作整包交給 Claude 編排 subagents，人給目標與脈絡；效果自述為不必一直解卡與按 yes、可無人看管跑數天至數週。無獨立量測，百分比自估。
- **Anthropic 內部**：用了 Claude 做多數 code review、stewarding 與 PR 核准；效果自述省人力且品質可靠性優於人工。無公開數據，標待查證。
- **Peyton Jones／Threads 作者**：用了貢獻清單先行＋可反駁＋forward reference，前者以 WizWoz 虛構例示範，後者以自創影印室排隊例（左隊等 10 分鐘、右隊 1 分鐘、多等 9 分鐘，算術已驗算）轉述；效果無量測，屬專家經驗法則與教學示範。

## 知識健檢（事實）

- **關係不對稱**：盤點發現 13 條 compares_with 單向。本週修復 8 條（Grok Bot 補 Duet／Dot 反向、Duet 補 Muse、Dot 補 Muse／sandbox、Muse 補 sandbox／PNAS、LLM Wiki 補 Keshav），各附反向理由、updated_at 改 2026-12-25。剩 5 條未修並說明理由：LLM Wiki 與 Keshav 指向研究助理協議的 2 條——該文件是治理文件，修改須經同意，不在週報順手改；2026-12-18 週報指向 PNAS、Kestin、LLM Wiki 的 3 條——週報是歷史統整快照，在論文篇目上加指向週報的反向邊會污染篇目關係，較合適的修法是把週報那 3 條改型為 related_to，待同意後處理。
- **無入邊**：新篇 Cherny、Peyton Jones 皆有主題頁入邊；三個主題頁原本無入邊，本週報以 related_to 連入，其中兩個本週有更新的主題頁已補反向 related_to，AI 輔助學習主題頁本週未動、不為補邊而改其 updated_at；software-ai-career 仍無入邊，是舊缺口。
- **contradicts**：PNAS↔Kestin 已雙向，本週無新增矛盾關係。

## 概念層掃描（提議，等同意再建立）

- **「批准邊界」**：出現在 7 篇（sandbox、Cherny、Keshav、PNAS、Dot、2026-12-18 週報、主題頁；含本週關係修復新寫入的 reason），用法各異——產品批准卡、hostname 白名單、只委派可檢查之事、Tutor 護欄、auto mode 判斷層。提議在主題「Agent 批准邊界」下建概念筆記，彙整各篇怎麼用這個概念。
- **「設計深度」**：出現在 5 篇（PNAS、Kestin、CAPE-P、2026-12-18 週報、主題頁），各篇結論落在梯度不同位置（負端、止血、正端、流程端）。提議在主題「AI 輔助學習」下建概念筆記。注意它與「護欄」（6 篇，含本週關係修復新寫入）高度重疊，建一個即可，建議以設計深度為主概念、護欄為其子概念。

兩者皆只提議、不自行建立。

## 研究缺口

1. **auto mode 的誤擋／漏擋率與損害案例**：判斷層可信度目前只有自述，缺官方或獨立數據。
2. **驗收網判準未實測**：「規格粒度由驗收自動化決定」是本週推論，缺對照案例（同一任務有無 verify 的錯誤率差異）。
3. **程式教育直接證據仍缺**（延續上週）：AI 輔助學習梯度來自數學與物理，程式場景只能類推；CAPE-P 待無 AI 遷移測驗驗證。
4. **查證債集中到期**：本週報入庫後 16 篇 review_after 同為 2027-01-15，四篇 Agent 產品資訊與 Cherny 自述是主要債源，需拆批而非同日清倉。
5. **主張查證與效果查證未拆分**：verification_status 單欄位壓住兩種查證，Peyton Jones 篇（主張已查證、效果無量測）是現成例子。

## 教學應用（點明方向，不代做教材）

- 專題報告的貢獻清單改寫練習：每條改成可反駁主張並標證據位置，指不出來就降格或刪除。
- 「給目標 vs 給步驟」可作 AI 協作課堂討論：讓學生先寫 verify（測試或檢查表），再決定指令粒度。
- 批准邊界三層（判斷／執行環境／資料流向）可對照學生使用 AI 的邊界與學術誠信討論，延續上週方向。

## 下週追蹤方向

1. 查 auto mode 官方文件全文與誤擋／漏擋數據，推進 Cherny 篇查證。
2. 2027-01-15 查證債拆批：先排四篇 Agent 產品的官方來源補齊。
3. 補程式教育場景的 AI 輔助學習實證，填補缺口 3。
4. 概念筆記「批准邊界」「設計深度」與週報關係改型，待同意後建立／處理。
5. Raw 層、log、lint 是否寫入研究協議，仍待決策。

## 參考文獻

- Boris Cherny（@boris_cherny），Threads 長串，2026-12-23。https://www.threads.com/@boris_cherny/post/DhTZKwek_om
- Simon Peyton Jones, How to Write a Great Research Paper（Microsoft Research 託管投影片）。https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/en-us-events-2013summerschool-simon-pj.pdf
- 本知識庫：claude-code-boris-cherny、paper-introduction-contributions-peyton-jones、三個主題頁與 2026-12-18 週報。
