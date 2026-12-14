# 進財知識庫

個人知識管理網站：把 Threads 貼文、網路文章、論文、工具研究與個人筆記，整理成可檢索、可視化、可追溯的知識資產。使用者是博士班研究生兼大學教師，研究與教學關注程式教育與 AI。

- 網站：https://jinlong2026-ai.github.io/personal-knowledge-base/
- 部署：GitHub Pages（`main` 分支根目錄），純靜態網站，無後端、無建置流程
- 維護規範：所有 AI Agent 維護本專案前，必須先讀 [AGENTS.md](AGENTS.md) 與 [docs/research-protocol.md](docs/research-protocol.md)

> 注意：本 Repository 與網站為公開，寫入的內容都會公開。私人資訊入庫前必須先經使用者確認。

## 功能

- **知識圖譜**：打開先看完整圖譜，兩種模式——分類圖譜（心智圖階層：知識庫 → 主題 → 標籤 → 文章）與文章關聯圖譜（依 relations 關係連接，可依主題與關係類型篩選）；有機分布、可拖曳平移、雙指縮放，靜止時自動停止運算
- **主題**：主題色塊與標籤雲；不同主題、來源分類與標籤以不同顏色區分（明亮日系大地色系，主題不用粉紅色）
- **搜尋**：多關鍵字、中英文混合與模糊搜尋，依標題／標籤／摘要／內容權重排序並顯示命中片段；可依主題、來源、知識類型、查證狀態、日期篩選，依相關程度／建立／更新日期排序（純瀏覽器端輕量實作）
- **收藏**：依新增日期排序，附搜尋框與來源分類快捷篩選按鈕（筆記、網路文章、Threads 等）
- **文章閱讀**：每篇文章有永久網址（`#/note/<id>`，支援上一頁、重新整理、書籤與複製連結）、Markdown 渲染、文章目錄、閱讀進度、知識關聯與相關文章、最後更新日期與證據查證狀態、未讀／已讀／稍後閱讀本機狀態；點標籤顯示該標籤全部文章（依日期排序，彈窗疊在原頁）
- **Markdown 與安全性**：評估過成熟解析工具（如 marked＋DOMPurify），但本專案無建置流程、需離線可靠與零相依，故保留輕量自製解析器並強化：所有文字先 HTML escape、連結與圖片只允許 http/https/mailto/錨點/相對路徑（封鎖 javascript:、data: 等協定）、相對圖片路徑解析至 docs/、外部連結加 rel="noopener noreferrer"
- **本機草稿**：瀏覽器內新增的筆記是「本機草稿」（卡片有標示），與正式知識明確區分；合併時以 ID 去重，正式知識優先，不會重複出現
- **匯入／匯出**：匯入先驗證格式並預覽新增／更新／重複／衝突數量，確認後才寫入，不覆蓋刪除既有本機資料；匯出可選本機草稿／正式知識／完整知識庫
- **知識收件匣 Inbox**：收藏頁可暫存網址、想法、研究問題，狀態分待處理／處理中／待確認／已入庫（存於本機瀏覽器）
- **跨裝置收件匣評估**：可使用 GitHub Issues 作為跨裝置收件匣，Agent 能讀取待處理 Issue、研究整理後更新正式知識庫；但本 repo 公開，Issue 內容也是公開的，私人內容不得放入。前端不保存任何 GitHub Token 或憑證；若需私有同步，須另行評估後端或付費服務並取得同意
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
