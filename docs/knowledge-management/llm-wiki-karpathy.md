---
id: "llm-wiki-karpathy"
title: "LLM Wiki（Karpathy）：讓 LLM 維護個人知識庫的方法論"
source: "網路文章"
category: "知識管理"
tags: ["知識管理", "LLM Wiki", "Karpathy", "RAG", "個人知識庫"]
author: "進財"
created_at: "2026-12-15"
updated_at: "2026-12-25"
summary: "Karpathy 2026 年 4 月提出的 LLM Wiki 模式：不用 RAG 每次重新檢索，而是讓 LLM 把知識編譯一次、持續維護成結構化 Markdown wiki；三層架構（Raw／Wiki／Schema）與三個操作（Ingest／Query／Lint），並對照本知識庫可借的做法。"
source_url: "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f"
parentTag: "知識管理"
note_type: "research"
verification_status: "待查證"
review_after: "2027-01-15"
evidence:
  - claim: "Karpathy 於 2026 年 4 月發文表示把大量 token 用於建立個人知識庫，隨後發布 LLM Wiki idea file Gist"
    source_url: "https://dev.to/urvvil/andrej-karpathys-llm-wiki-create-your-own-knowledge-base-5dij"
    source_type: "媒體報導"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "待查證"
    evidence_note: "二手整理轉述原始貼文與 Gist；原始 Gist 連結見 source_url，本次未逐字核對原文，標待查證"
  - claim: "LLM Wiki 三層架構為 Raw sources（不可變）、Wiki（LLM 維護的 Markdown）、Schema（CLAUDE.md／AGENTS.md），操作為 Ingest、Query、Lint"
    source_url: "https://wiki.raymondsapida.com/bookmarks/2298"
    source_type: "個人實測"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "待查證"
    evidence_note: "多篇獨立整理一致描述此架構；屬模式文件而非產品規格，細節以原始 Gist 為準"
  - claim: "Karpathy 單一研究主題的 wiki 約 100 篇文章、40 萬字，幾乎非本人直接撰寫"
    source_url: "https://wiki.raymondsapida.com/bookmarks/2298"
    source_type: "個人實測"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "待查證"
    evidence_note: "作者自述經二手轉述，無法獨立驗證規模數字"
relations:
  - target: "research-protocol"
    type: "compares_with"
    reason: "LLM Wiki 的 Schema 層與 Ingest／Lint 操作，對照本知識庫的 AGENTS.md 治理、研究助理協議與 validate 驗證，兩者同為以規則文件約束 LLM 維護知識"
  - target: "welcome"
    type: "related_to"
    reason: "同屬知識管理主題：welcome 說明本知識庫用法，本文提供外部方法論對照與可借做法"
  - target: "how-to-read-paper-ai-keshav"
    type: "compares_with"
    reason: "反向對照（2026-12-25 週報修復單向關係）：LLM Wiki 增量維護知識庫，Keshav 第三遍 nuggets 累積個人研究本體論；差別在 Keshav 強調只委派可檢查之事"
---

# LLM Wiki（Karpathy）：讓 LLM 維護個人知識庫的方法論

## 摘要

LLM Wiki 是 Andrej Karpathy 於 2026 年 4 月提出的一種個人知識庫模式（pattern），不是產品。他先在 X 發文表示，自己把大量 token 用在建立個人知識庫而非寫程式，兩天後發布一份 GitHub Gist「idea file」，讓讀者把文件貼給自己的 LLM Agent（Claude Code、Codex 等），由 Agent 依其領域實例化。核心主張：不要用 RAG 在每次查詢時從原始文件重新拼湊知識，而是讓 LLM 增量建立並持續維護一個結構化、互相連結的 Markdown wiki，知識編譯一次、持續更新、反覆複用。社群在一週內出現多個實作與 skill 套件。

## 背景

傳統個人知識庫的死因通常不是工具，而是維護成本：人類蒐集容易、整理困難，摘要、交叉引用、歸檔這類雜務沒人想做，庫就逐漸荒廢。RAG 路線繞開整理問題，查詢時即時檢索原始文件，但每次查詢都要重新發現知識，跨文件的合成、矛盾標記、脈絡累積都不存在。

Karpathy 的觀察是：LLM 恰好擅長這種簿記工作。他用編譯器比喻——原始文件是原始碼，LLM 是編譯器，wiki 是編譯產物；查詢是執行，Lint 是測試。他的名言是「Obsidian 是 IDE，LLM 是程式設計師，wiki 是 codebase」。據轉述，他單一研究主題的 wiki 已成長到約 100 篇文章、40 萬字，幾乎非本人直接撰寫（作者自述，待查證）。

## 相關工作（Related Work）

- **RAG**：查詢時檢索原始文件片段再生成答案。優點是零整理成本；缺點是知識不累積、跨文件合成弱、每次查詢重做工。
- **一般收藏／筆記工具**：保存連結與標籤，檢索靠關鍵字，缺乏統整與交叉引用維護。
- **本知識庫**：Markdown 為正式來源、AGENTS.md 治理、分層筆記（Source／Research／Synthesis）、結構化證據與查證狀態、relations 關聯、validate 驗證、晨報與週五 Synthesis。與 LLM Wiki 同屬「LLM 維護知識」路線，但多了證據分級與公開部署。

## 作法

### 三層架構

| 層 | 內容 | 誰負責 |
| --- | --- | --- |
| Raw sources | 蒐集的文章、論文、圖片、資料 | 人類放入，LLM 只讀、永不修改，是事實來源 |
| Wiki | LLM 生成的 Markdown：摘要、實體頁、概念頁、比較、總覽、合成、index、log | LLM 全權維護，人類閱讀 |
| Schema | CLAUDE.md／AGENTS.md：結構、慣例、Ingest／Query／Lint 工作流程 | 人類與 LLM 共同制定演進 |

### 三個操作

1. **Ingest**：新來源放入 raw 後，LLM 讀取、寫摘要頁，並連動更新約 10–15 個相關 wiki 頁：補交叉連結、標記矛盾、必要時建新概念頁，更新 index.md 與 log.md。
2. **Query**：對 wiki 提問，LLM 先讀 index 找相關頁，再合成附引用的答案；好的問答結果應回寫進 wiki，而非消失在聊天中。
3. **Lint**：定期健檢——找矛盾、孤兒頁、過時主張、缺失連結與可補的研究缺口。

### 工具選擇

純 Markdown 加 git 版控，Obsidian 當檢視器，Claude Code 等 Agent 當維護者。index 檔案在約 100 個來源、數百頁規模內足夠，不需要向量資料庫；圖片的內嵌閱讀是已知不便之處。

## 實證案例

- **Karpathy 本人**：用了什麼——LLM Agent 維護研究主題 wiki；怎麼用——蒐集來源、提問、看 wiki 成長，自己幾乎不直接寫；效果——據轉述約 100 篇、40 萬字（自述，待查證）。問題：規模與品質無法獨立驗證。
- **社群實作**：用了什麼——一週內出現 llmwiki、obsidian-wiki 等實作與 Claude Code skill 套件；怎麼用——把 idea file 貼給 Agent 實例化；效果——模式快速擴散，顯示「貼給 Agent 就能落地」是其傳播關鍵。問題：各實作品質不一，無統一評測。
- **中文圈實作（kiwi-walk）**：用了什麼——Obsidian 加 Claude Code skills；怎麼用——以生活域為頂層、Inbox 解耦放入與分類、hooks 把規則變成硬約束；效果——跑半年後 skills 收斂成管線。問題：個人經驗，效果屬自述。

## 討論

好處有三。第一，知識複利：整理一次、反覆複用，交叉引用與矛盾標記在 Ingest 時就完成，查詢讀的是成品。第二，維護成本趨近於零：系統能活取決於維護成本，而非架構優雅程度。第三，無鎖定：純 Markdown 加 git，十年後仍可讀。

限制也明確。第一，品質押在 LLM 的整理紀律上：LLM 會自信地寫錯、抹平矛盾、生成無出處的連結；原版沒有證據分級，規模大了之後難以分辨哪句可信。第二，index 做法只適用個人／團隊小規模。第三，圖片處理不便。第四，它是抽象 idea file，結構與工具需自行設計。

### 對照本知識庫可借的做法

本知識庫已有 Schema 層（AGENTS.md＋研究助理協議）、Wiki 層（docs/ Markdown）、Lint（validate＋Actions）、Synthesis（週五週報）與 relations，且多了證據分級。可借者按價值排序：

1. **Raw 層**：原始來源不可變保存，避免來源改版或連結失效後證據斷裂；因 repo 公開，須注意版權與隱私，只存擷取或私人來源不入庫。
2. **Ingest 連動更新紀律**：入庫時檢查 relations 鄰居，舊頁受影響同步更新並在 commit 說明。
3. **知識健檢 Lint**：在格式驗證之外，定期查矛盾、孤兒頁、過時主張，配合 review_after 到期。
4. **Query 回寫**：有價值的問答整理主動提議入庫，不消失在聊天中。
5. **index／log**：人讀目錄與知識成長流水，可由索引生成程式順便產出，週報兼任 log。

## 結論

LLM Wiki 證明了「LLM 維護 wiki」模式可行且會複利，其傳播力來自 idea file 的低落地門檻。但可信度需要額外紀律：本知識庫的證據結構、查證狀態與驗證流程正好補上原版的缺口；反過來，Raw 層、Ingest 連動更新與知識健檢是本知識庫值得吸收的三項。

## 參考文獻

- Karpathy, A. LLM Wiki idea file（GitHub Gist）：https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f
- How to Build Karpathy's LLM Wiki: The Complete Guide to AI-Maintained Knowledge Bases：https://wiki.raymondsapida.com/bookmarks/2298
- Andrej Karpathy's LLM Wiki: Create your own knowledge base（DEV Community）：https://dev.to/urvvil/andrej-karpathys-llm-wiki-create-your-own-knowledge-base-5dij
- LLM Wiki 知識庫架構（kiwi-walk）：https://kiwi-walk.com/blogs/engineer/llm-wiki-architecture-blog/
- Karpathy's LLM Wiki: Structure, Workflow & Limits（JAY Project）：https://jay-project.kr/en/blog/karpathy-llm-wiki-explained
