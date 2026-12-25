---
id: "paper-introduction-contributions-peyton-jones"
title: "論文 Introduction 怎麼寫：貢獻要可反駁、逐條標證據（Peyton Jones）"
source: "Threads"
category: "知識管理"
tags: ["知識管理", "研究寫作", "論文寫作", "Introduction", "Simon Peyton Jones", "研究方法"]
author: "進財"
created_at: "2026-12-25"
updated_at: "2026-12-25"
summary: "Threads 作者以影印室排隊例子示範好的 Introduction：先用具體例子讓讀者自己做一次決策，再列貢獻；貢獻每條都要是可以被反駁的主張，並標明哪一節提供證據。源頭是 Simon Peyton Jones《How to Write a Great Research Paper》投影片，已對照原文查證。"
source_url: "https://www.threads.com/@adventureinblockchains/post/DhWbjVPmmDK"
parentTag: "知識管理"
note_type: "research"
verification_status: "待查證"
evidence:
  - claim: "Peyton Jones 主張 Introduction 只做兩件事：描述問題、陳述貢獻；貢獻用條列、不要讓讀者猜，且貢獻應該是可反駁的（refutable）"
    source_url: "https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/en-us-events-2013summerschool-simon-pj.pdf"
    source_type: "官方文件"
    published_at: ""
    checked_at: "2026-12-25"
    verification_status: "已查證"
    evidence_note: "Microsoft Research 託管的演講投影片原文已讀：Introduction 一頁、describe the problem / state your contributions、Contributions should be refutable 頁面與 WizWoz 對照例俱在"
  - claim: "Peyton Jones 主張逐條檢查 Introduction 的主張、找出證據並從主張處 forward reference 到證據所在章節，證據可為分析比較、定理、量測、案例研究"
    source_url: "https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/en-us-events-2013summerschool-simon-pj.pdf"
    source_type: "官方文件"
    published_at: ""
    checked_at: "2026-12-25"
    verification_status: "已查證"
    evidence_note: "同份投影片 Evidence 頁原文；他同時反對「the rest of this paper is structured as follows」式章節導覽，改用敘事中的 forward references"
  - claim: "Threads 作者設計影印室排隊例子：左隊 2 人各印 50 頁、右隊 5 人各印 2 頁、每台每分鐘 10 頁，排左隊 9:05 輪到、排右隊 8:56 輪到，用來示範例子開場與可反駁貢獻"
    source_url: "https://www.threads.com/@adventureinblockchains/post/DhWbjVPmmDK"
    source_type: "個人實測"
    published_at: "2026-12-24"
    checked_at: "2026-12-25"
    verification_status: "已查證"
    evidence_note: "原串文 3 則加來源註記已逐則讀取；作者明言影印室情境、數字與示範引言均為其設計，非 Peyton Jones 原例；等待時間算術已自行驗算無誤（100 頁÷10＝10 分鐘、10 頁÷10＝1 分鐘）"
relations:
  - target: "how-to-read-paper-ai-keshav"
    type: "compares_with"
    reason: "一讀一寫的對照：Keshav 教讀者用五個 C 快速抓貢獻，Peyton Jones 教作者把貢獻寫成可反駁主張並標證據章節；作者寫得越符合後者，讀者第一遍越容易抽出正確碎片"
  - target: "research-protocol"
    type: "applies_to"
    reason: "本庫結構化證據（主張綁 source_url 與查證狀態）正是同一紀律的知識庫版本：每條主張都要能被檢驗、並指向證據所在處"
---

# 論文 Introduction 怎麼寫：貢獻要可反駁、逐條標證據（Peyton Jones）

## 摘要

2026-12-24，Threads 帳號「區塊鏈科學家的伯樂人生」（@adventureinblockchains）用三則串文談好的論文 Introduction 怎麼寫，源頭標明是 Simon Peyton Jones 的演講《How to Write a Great Research Paper》，影印室情境與數字則是作者自創的教學例子。核心主張兩條：**每一條貢獻都要是可以被反駁的主張**，且**每一條貢獻都要標明哪一節提供證據**。開場手法則是用具體例子讓讀者在讀到術語之前，先自己做一次決策。本文對照 Peyton Jones 投影片原文查證後整理，並連到本知識庫的證據紀律。

## 背景

Peyton Jones（Microsoft Research Cambridge、Haskell 主要設計者之一）的《How to Write a Great Research Paper》是資工領域流傳多年的演講投影片，給七個建議，其中第 4 點「Nail your contributions to the mast」談 Introduction 寫法：Introduction 一頁，只做兩件事——描述問題、陳述貢獻，其餘皆非。貢獻清單要先寫，它驅動整篇論文：論文的任務就是 substantiate（證成）這些主張。不要讓讀者猜你的貢獻是什麼。

Threads 作者把這套主張用一個排隊決策例子重新演示，屬於方法論轉述加自創範例，歸屬交代清楚（來源註記明言情境、數字與示範引言均為其設計）。

## 相關工作（Related Work）

- **Keshav 三遍閱讀法（本知識庫 how-to-read-paper-ai-keshav）**：讀者端的方法。第一遍五個 C 中的 contributions，就是要快速抓作者宣稱的貢獻；Keshav 給作者的建議是「把每個主張明說、放在證據與假設旁邊，讓人類與機器讀者抽出同一個碎片」——與 Peyton Jones 的要求完全同向，一讀一寫互為鏡像。
- **本庫研究助理協議的結構化證據**：每條重要主張綁 source_url、查證狀態與 evidence_note，是同一紀律搬到知識庫：主張可檢驗、證據可定位。
- **Peyton Jones 原投影片的其他主張**：用例子引入問題（不要用「這問題很重要、很多人研究過」開場）；反對「the rest of this paper is structured as follows」式導覽段，改在敘事中 forward reference 每個重要部分。

## 作法

### 例子開場：先讓讀者做決策

Threads 作者的示範：早上 8:55，9 點交紙本報告，衝進影印室，兩台印表機一樣快，左邊排 2 人、右邊排 5 人，排哪邊？第二則揭曉：左隊每人印 50 頁（共 100 頁），右隊每人印 2 頁（共 10 頁），每台每分鐘印 10 頁、不計換人時間——排左隊 9:05 才輪到，排右隊 8:56 就輪到。接著反問：印表機上方螢幕只能顯示一個數字，你希望看到排隊人數，還是待印總頁數？

作者點明這是他喜歡用例子開場的原因：讀者還沒讀到「資訊不完整下的決策」這幾個字，就已經做了一次決策。例子不是裝飾，是讓讀者先體驗問題、再給術語。這與 Peyton Jones 投影片「Use an example to introduce the problem」是同一主張。

### 貢獻寫法一：每條都要可反駁

對照組（Threads 作者設計）：

- 不可反駁：「本文探討排隊人數與等待時間的關係。」——不管算出什麼結果，這句話都成立，所以什麼也沒說。
- 可反駁：「人少的那隊一定比較快。」——能檢驗，而且剛才的例子 9 分鐘等待已經把它推翻。

Peyton Jones 原投影片的對照例是虛構系統 WizWoz：「我們描述 WizWoz 系統，它真的很酷／我們研究它的性質／我們實際用過」是反例；正例是「我們給出支援並行程序的語言語法與語意（第 3 節）／我們證明型別系統健全且型別檢查可判定（第 4 節）／我們用 WizWoz 做了 GUI 工具包並實作文字編輯器，長度是 Java 版的一半（第 5 節）」。差別在於正例每條都可能為假，因此為真時才有資訊量。

### 貢獻寫法二：每條標明證據章節

Threads 作者把排隊例子寫成論文式貢獻清單示範：

- 即使兩台印表機一樣快，排人少的那隊仍可能多等 9 分鐘（反例見第 2 節）。
- 在上述條件下，等待時間等於待印總頁數除以列印速度；哪隊剩的頁數少，哪隊先輪到（推導見第 3 節）。

並補一句檢查法：如果翻到第 2 節找不到反例、第 3 節找不到推導，要改的可能就不只 Introduction 了。Peyton Jones 原文同理：逐條檢查 Introduction 的主張、辨認證據、從主張處 forward reference；證據可以是分析與比較、定理、量測、案例研究。

## 實證案例

- **Peyton Jones 本人**：用了什麼——貢獻清單先行加可反駁加 forward reference 的寫法；怎麼用——在其演講投影片中以 WizWoz 虛構例對照示範，並主張貢獻清單驅動整篇論文寫作；效果——投影片在資工社群流傳多年、被多所大學課程引用（本次查證見 Microsoft Research 託管版與多份課程鏡像），但無受控量測證明採用此寫法提高錄取率，屬專家經驗法則而非實證結論。
- **Threads 作者**：用了什麼——自創影印室例子轉述同一方法；怎麼用——三則串文先拋決策問題、再揭曉數字、最後給貢獻清單示範；效果——串文本身即示範了例子開場（讀者先選邊、再被數字推翻），但無學習成效量測。

無法以來源證據回答效果量測的案例不另寫；以上兩例的效果欄已如實標明無量測。

## 討論

這篇對博士生最可直接套用的是**投稿前檢查表**：把 Introduction 的貢獻清單逐條拿出來問兩個問題——這條可能為假嗎（不可反駁就重寫或刪除）？證據在哪一節（指不出來就表示論文還沒寫完，或主張該降格）？這正是 Peyton Jones 說的「貢獻清單驅動整篇論文」：清單不是寫完正文後補的摘要，而是正文的驗收規格。

與本知識庫的對照有兩層。其一，證據紀律同構：本庫每條 evidence 綁來源與查證狀態、關係要寫理由，就是把「主張—證據」對應關係強制化；差別在論文的證據在自己章節裡，知識庫的證據在外部來源。其二，讀寫鏡像：Keshav 第一遍要抓的 contributions，若作者照 Peyton Jones 寫，讀者（含 AI 摘要）抽出的碎片就正確；作者寫得含糊，AI 摘要只會把含糊放大。程式教育上也可反用：讓學生把自己的專題報告貢獻改寫成可反駁主張並標證據位置，是現成的學術寫作練習。

限制要說清楚：這是會議論文（尤其資工）脈絡的經驗法則，Introduction 一頁的篇幅主張不適用所有學門與期刊格式；「可反駁」在質性研究、設計研究中的對應形式（可被經驗材料挑戰的主張）需要轉譯，不能照字面套。方法本身無成效量測，證據等級是專家共識與長期流傳，不是 RCT。

## 結論

好的 Introduction 是驗收規格而非廣告文案：用例子讓讀者先體驗問題，貢獻逐條寫成可能為假的主張，並逐條指向證據章節；指不出證據的主張，就是論文還沒完成的地方。這條紀律與本庫的結構化證據、Keshav 的讀者端方法構成同一條線：主張必須可檢驗，證據必須可定位。

## 參考文獻

- Threads 原串文（@adventureinblockchains，2026-12-24）：https://www.threads.com/@adventureinblockchains/post/DhWbjVPmmDK
- Simon Peyton Jones, How to Write a Great Research Paper（Microsoft Research 託管投影片）：https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/en-us-events-2013summerschool-simon-pj.pdf
- 本知識庫：用 AI 讀論文：Keshav 三遍閱讀法的 AI 修訂版（how-to-read-paper-ai-keshav）
