# 進財知識庫

個人知識管理網站：把 Threads 貼文、網路文章、論文、工具研究與個人筆記，整理成可檢索、可視化、可追溯的知識資產。使用者是博士班研究生兼大學教師，研究與教學關注程式教育與 AI。

- 網站：https://jinlong2026-ai.github.io/personal-knowledge-base/
- 部署：GitHub Pages（`main` 分支根目錄），純靜態網站，無後端、無建置流程
- 維護規範：所有 AI Agent 維護本專案前，必須先讀 [AGENTS.md](AGENTS.md) 與 [docs/research-protocol.md](docs/research-protocol.md)

> 注意：本 Repository 與網站為公開，寫入的內容都會公開。私人資訊入庫前必須先經使用者確認。

## 功能

- **知識圖譜**：打開先看完整圖譜，兩種模式——分類圖譜（心智圖階層：知識庫 → 主題 → 標籤 → 文章）與文章關聯圖譜（依 relations 關係連接，可依主題與關係類型篩選）；有機分布、可拖曳平移、雙指縮放，靜止時自動停止運算
- **主題**：主題色塊與標籤雲；不同主題、來源分類與標籤以不同顏色區分（明亮日系大地色系，主題不用粉紅色）
- **搜尋**：全文搜尋標題、摘要、內容、作者、分類與標籤，附來源快捷篩選
- **收藏**：依新增日期排序，附搜尋框與來源分類快捷篩選按鈕（筆記、網路文章、Threads 等）
- **文章閱讀**：Markdown 渲染（標題、表格、圖片直接嵌入）、文章目錄跳轉、閱讀進度條、相關文章推薦；點標籤顯示該標籤全部文章（依日期排序，彈窗疊在原頁）
- **本機筆記**：瀏覽器內新增筆記（存於 localStorage）、JSON 匯入／匯出
- **手機優先**：版面與互動以手機瀏覽為準

## 架構

```
index.html                  網站結構（圖譜／主題／搜尋／收藏四個檢視）
assets/
  app.js                    前端邏輯：搜尋篩選、Markdown 渲染、知識圖譜
  style.css                 樣式（日系大地色系、手機優先）
data/
  notes.json                自動生成的索引檔（勿手動編輯）
scripts/
  build_index.py            由 Markdown 生成 data/notes.json
  validate.py               知識資料自動驗證（格式檢查，非事實查證）
schemas/
  note.schema.json          Front Matter 資料 Schema
tests/
  test_validate.py          驗證程式測試
.github/workflows/
  deploy.yml                GitHub Actions 驗證與部署
docs/
  research-protocol.md      研究助理工作協議
  ai-agents/                AI Agent 主題文件與示意圖
  weekly/                   週五整週統整週報（建立後）
AGENTS.md                   AI Agent 治理規範
README.md                   本文件
```

Markdown 是唯一正式的知識資料來源（Single Source of Truth）：每篇知識是 `docs/` 下的獨立 Markdown，以 YAML Front Matter 儲存中繼資料。`data/notes.json` 是由 `scripts/build_index.py` 自動生成的索引檔供網站讀取，不得手動編輯；修改 Markdown 後執行 `python3 scripts/build_index.py` 即可更新。

## 資料格式

每篇 Markdown 的 YAML Front Matter 包含 `id`、`title`、`source`、`category`、`tags`、`author`、`created_at`、`updated_at`、`summary`、`source_url`，以及分層與證據欄位 `note_type`（source／research／synthesis）、`verification_status`、`review_after`、`evidence`（結構化證據紀錄）、`relations`（文章關聯：目標 ID、關係類型、理由）與選填的 `parentTag`。生成後的 `data/notes.json` 每則收藏包含：

```json
{
  "id": "unique-id",
  "title": "標題",
  "source": "筆記 | Threads | 網路文章 | 論文 | 工具研究 | 使用指南 | 研究主題 | 職涯 | 週報 | 其他",
  "category": "主題分類",
  "tags": ["標籤"],
  "parentTag": "圖譜父標籤",
  "author": "作者",
  "url": "原始連結",
  "date": "2026-12-14",
  "summary": "一句話摘要",
  "content": "Markdown 全文"
}
```

## 知識整理流程

使用者提供 Threads 貼文、網路文章、連結或主題後，由研究助理依 [docs/research-protocol.md](docs/research-protocol.md) 處理：擴充檢索、查證、證據分級，寫成學術論文層次文件（摘要、背景、相關工作、作法、實證案例、討論、結論、參考文獻），案例呈現「誰用了什麼、怎麼用、效果如何」，附圖表與示意圖，分類打標籤後入庫。每日晨報彙報昨日整理，每週五整週統整寫成週報文件。

## 部署

推送 `main` 後，GitHub Actions（`.github/workflows/deploy.yml`）自動執行資料驗證、JSON 索引一致性檢查與測試，全部通過才部署 GitHub Pages；驗證失敗不部署，錯誤訊息保留在 Actions 執行紀錄。Workflow 不會 commit 回 repo，不會形成迴圈。

本機驗證：`python3 scripts/build_index.py && python3 scripts/validate.py && python3 -m unittest discover -s tests`

注意：格式驗證通過不等於文章事實已查證。修改 CSS/JS 時同步更新 `index.html` 的資源版本號（`?v=`）避免手機快取舊版。
