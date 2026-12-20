---
id: "cape-p-practical-sessions-badhani"
title: "實作課的流程護欄：CAPE-P 框架（Badhani 等人 2026）"
source: "論文"
category: "程式教育"
tags: ["程式教育", "AI 輔助學習", "實作課設計", "護欄設計", "認知卸載"]
author: "進財"
created_at: "2026-12-20"
updated_at: "2026-12-20"
summary: "Badhani、Sharma、Bhardwaj（Journal for Research and Practice in College Teaching 2026）：AI 能生成完整程式後，實作課重心從產出程式移到理解、評估、探究、解釋。CAPE-P 四階段 Conceptualize／Analyze／Probe／Explain，評量逐階段對應證據。試行僅 20 人一次課的感知問卷，無學習成效量測，證據等級遠低於 RCT。"
source_url: "https://www.journals.uc.edu/index.php/jrpct/article/download/8958/7159"
parentTag: "AI"
note_type: "research"
verification_status: "待查證"
review_after: "2027-01-15"
evidence:
  - claim: "CAPE-P 為 Conceptualize、Analyze、Probe、Explain 四階段，非線性、工具中立，AI 生成程式碼定位為學習素材而非最終答案；評量從程式產出改為逐階段證據（問題分析、程式批判、測試紀錄、口頭解釋）"
    source_url: "https://www.journals.uc.edu/index.php/jrpct/article/download/8958/7159"
    source_type: "論文"
    published_at: ""
    checked_at: "2026-12-20"
    verification_status: "待查證"
    evidence_note: "已讀全文 PDF；期刊為 Journal for Research and Practice in College Teaching 11(1)，作者德里大學 Maitreyi College"
  - claim: "試行 20 名大學生、單一課程、一次實作課（學生紀錄管理系統，刻意埋邊界案例，AI 使用可選）；85% 認為 Explain 有助理解、80% 更投入、75% Conceptualize 有助先理解問題、70% Analyze 促使批判檢視；最有用 Analyze、最難 Conceptualize"
    source_url: "https://www.journals.uc.edu/index.php/jrpct/article/download/8958/7159"
    source_type: "論文"
    published_at: ""
    checked_at: "2026-12-20"
    verification_status: "待查證"
    evidence_note: "感知問卷，無對照組、無學習成效量測；作者自述僅為可行性證據而非效果證據"
  - claim: "理論支點為 cognitive offloading vs reloading：AI 外包認知，教學須刻意把挑戰重新載入，認知負荷從寫語法移到理解與評估演算法"
    source_url: "https://www.journals.uc.edu/index.php/jrpct/article/download/8958/7159"
    source_type: "論文"
    published_at: ""
    checked_at: "2026-12-20"
    verification_status: "待查證"
    evidence_note: "框架拼裝既有文獻（Wing 運算思維、McCauley 除錯學習、Flavell 後設認知），非新實證"
relations:
  - target: "generative-ai-guardrails-learning-pnas"
    type: "compares_with"
    reason: "兩種護欄方向對照：PNAS 是工具端護欄（只給提示不給答案），CAPE-P 是教學流程端護欄（AI 照用，認知工作被流程強制回來）"
  - target: "ai-tutoring-outperforms-active-learning-kestin"
    type: "related_to"
    reason: "同屬設計深度光譜：Kestin 是完整教學法工程化的 RCT 正端，CAPE-P 是流程設計但只有感知問卷證據"
  - target: "how-to-read-paper-ai-keshav"
    type: "related_to"
    reason: "Analyze／Explain 與 Keshav 的 AI 出題考讀者同屬主動提取：不接受現成答案，須批判檢視並講出來"
  - target: "programming-education-ai"
    type: "supports"
    reason: "為程式教育與 AI 主題提供實作課重新設計的具體框架與評量對應表"
---

# 實作課的流程護欄：CAPE-P 框架（Badhani 等人 2026）

## 摘要

Badhani、Sharma、Bhardwaj（德里大學 Maitreyi College）2026 年發表於 Journal for Research and Practice in College Teaching：生成式 AI 能生成完整程式碼後，學生繳交的程式不再是學習的可靠指標。作者提出 CAPE-P 框架，把程式實作課的重心從「產出程式」移到理解、評估、探究、解釋程式，AI 生成的程式碼定位為學習素材而非最終答案。框架在 20 名大學生的一次實作課試行，學生與教師感知正面；但這只是可行性證據，沒有學習成效量測。

## 背景

程式實作課傳統上以 write-a-program 為核心：分析問題、設計演算法、寫程式、測試、除錯，繳交的程式同時是教學工具與能力評量。LLM 能依自然語言直接生成可執行程式、解釋概念、找錯與建議改進後，這個等式破了——程式交得出來，不代表學生經歷了抽象、分解、演算法設計、測試與除錯這些構成運算思維的認知活動。作者的問題不是「要不要讓學生用 AI」，而是「在學生拿得到 AI 生成程式碼的環境裡，實作課怎麼重新設計」。

## 相關工作（Related Work）

既有研究多聚焦 AI 程式助理的能力、學生對 AI 工具的感知、學術誠信挑戰與 AI 輔助程式的利弊（Becker 等人 2023；Denny 等人 2024；Kasneci 等人 2023），較少處理實作課本身的結構重設計。CAPE-P 拼裝的理論支點包括：Wing（2006）的運算思維、Robins 等人（2003）的程式理解與心智模型、McCauley 等人（2008）的除錯即學習、Flavell（1979）與 Zimmerman（2002）的後設認知與自我調節學習。最具原創性的概念是 cognitive offloading vs reloading：AI 把認知工作外包出去（Risko & Gilbert 2016），教學設計要刻意把挑戰重新載入學習過程，認知負荷從寫語法移到理解與評估演算法。

## 作法

CAPE-P 四階段，非線性、可從任一階段切入、工具中立，沒 AI 的傳統實作課也能用：

| 階段 | 做什麼 | 評量證據 |
| --- | --- | --- |
| Conceptualize | 用 AI 前先理解問題：需求、輸入輸出、分解、約束與邊界案例，產出流程圖或虛擬碼 | 問題分析報告、虛擬碼、流程圖 |
| Analyze | 批判檢視解法（自己的、老師給的、AI 生成的）：正確性、效率、可讀性、設計選擇、隱含假設 | 程式批判、複雜度分析、解法比較 |
| Probe | 動手測：不同輸入、邊界值、除錯、修改，理解程式行為與何時會壞 | 除錯報告、測試紀錄、修改後程式 |
| Explain | 講出來：程式走讀、同儕學習、反思報告、設計辯護 | 口頭報告、反思日誌、演算法解釋 |

關鍵設計：問題定義清楚，prompt 才好，學生也才有能力判斷 AI 解法對不對；評量從產品導向改過程導向，每階段都有可觀察的證據，迷思概念在過程中就暴露。

## 實證案例

誰用了什麼、怎麼用、效果如何：德里大學 Maitreyi College 的 20 名大學生，在一門程式課的一次實作課試行 CAPE-P。題目是學生紀錄管理系統，刻意埋入邊界案例（重複學號、輸入驗證、並列第一全顯示、空紀錄處理），AI 工具使用可選；學生依序完成四階段後填匿名問卷（7 題 Likert＋3 題開放式）。

效果（感知層次）：85% 認為 Explain 幫他們更懂程式運作，80% 覺得實作課更投入、更聚焦理解問題而非拿到能跑的程式，75% 認為 Conceptualize 有助先理解問題，70% 認為 Analyze 促使批判檢視而非直接接受；75% 想再上更多 CAPE-P 實作課。最有用的階段是 Analyze，最難的是 Conceptualize——習慣一坐下就寫程式的學生，覺得先花時間理解問題與找約束最挑戰。教師觀察到提問變概念性、迷思概念更早暴露、評量能看到過程。少數學生覺得比傳統實作課花時間，但承認理解更深。

## 討論

證據強度是這篇的硬傷：20 人、單校單課、一次課、無對照組、無學習成效量測，作者自己明說只是可行性證據。框架本身也不新，四階段是把「先想、再審、實測、講解」制度化；價值在評量證據逐階段對應好，設計課堂活動可以直接套。

放在本庫的證據梯度裡看，它補的是設計方向的另一端：PNAS 護欄研究是工具端護欄（AI 只給提示不給答案，止血但無增益）；CAPE-P 是教學流程端護欄（AI 照用，但認知工作被流程強制回來）；Kestin 是完整教學法工程化（+0.63 SD）。三者共同指向設計深度決定效果，但 CAPE-P 目前只有感知證據，流程護欄能不能產生學習增益，尚待 RCT 等級驗證——這正是可以設計的研究：CAPE-P 實作課 vs 傳統實作課，以無 AI 遷移測驗為結果指標。

## 結論

CAPE-P 提供一套可直接套用的實作課重新設計：四階段流程、逐階段評量證據、工具中立。概念上與認知重新載入的論證成立，試行感知正面；但學習效果未證。引用時應定位為設計框架與可行性報告，不可當效果證據。

## 參考文獻

- Badhani, S., Sharma, S., & Bhardwaj, M. (2026). Rethinking Practical Sessions for Programming Courses in the Age of AI-Generated Code: The CAPE-P Framework. Journal for Research and Practice in College Teaching, 11(1). https://www.journals.uc.edu/index.php/jrpct/article/download/8958/7159
- Becker, B. A., et al. (2023). Programming is hard—or at least it used to be. SIGCSE 2023.
- Denny, P., et al. (2024). Computing education in the era of generative AI. Communications of the ACM, 67(2).
- Wing, J. M. (2006). Computational thinking. Communications of the ACM, 49(3).
