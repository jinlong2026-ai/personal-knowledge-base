# 進財知識庫

個人知識管理網站，收藏 Threads 貼文、網路文章、論文與個人筆記。

## 功能

- 全文搜尋：標題、摘要、內容、作者、分類與標籤
- 來源與分類篩選
- 標籤雲與知識圖譜
- 卡片式瀏覽與詳情彈窗
- 瀏覽器本機新增筆記、JSON 匯入／匯出

## 資料格式

所有正式收藏存放在 `data/notes.json`，每則包含：

```json
{
  "id": "unique-id",
  "title": "標題",
  "source": "Threads | 網路文章 | 論文 | 筆記 | 其他",
  "category": "分類",
  "tags": ["標籤"],
  "author": "作者",
  "url": "原始連結",
  "date": "2026-12-14",
  "summary": "摘要",
  "content": "重點整理"
}
```

## 部署

GitHub Pages：Settings → Pages → Deploy from a branch → `main` / `(root)`。
