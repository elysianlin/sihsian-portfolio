# Sih-Sian Lin 個人作品集

純 HTML、CSS、JavaScript，不需要安裝套件或編譯。

## 在電腦上打開

1. 用 VS Code 打開整個資料夾。
2. 安裝擴充功能 **Live Server**。
3. 在 `index.html` 按右鍵 → **Open with Live Server**。

不要直接點兩下 `index.html`，瀏覽器會擋住 JSON 資料，報告和經歷不會出現。

## 想改什麼，去哪裡改

| 想改的內容 | 檔案 |
| --- | --- |
| 實驗報告 | `data/reports.json` |
| 工作經歷 | `data/experience.json` |
| 技能卡片 | `data/skills.json` |
| 跑馬燈、個人特質、修過的課 | `data/profile.json` |
| 首頁大標題、自我介紹、履歷區文字 | `index.html` |
| 網站顏色、字型、動畫 | `css/theme.css` |
| 自己加的 CSS | `css/custom.css` |
| 收信的 email | `js/contact.js`，以及兩個 HTML 檔裡的 email |
| 履歷、成績單 PDF | 換掉 `assets/docs/` 裡的檔案，檔名不變 |

上方選單和頁尾在 `index.html` 和 `report.html` 各有一份，修改時兩邊都要改。

## 新增一篇報告

1. PDF 放進 `assets/reports/`，圖片放進 `assets/images/reports/`。
2. 在 `data/reports.json` 加一筆。排在越前面，網頁上就越前面：

```json
{
  "id": "my-new-report",
  "course": "CHEM 220L — Quantitative Analysis",
  "title": "報告標題",
  "subtitle": "報告頁標題下面的一句話",
  "performed": "December 1, 2026",
  "reported": "December 8, 2026",
  "teaser": "首頁卡片上的簡介",
  "techniques": ["UV-Vis spectroscopy", "Serial dilution"],
  "learnings": ["學到的第一件事", "學到的第二件事"],
  "image": "assets/images/reports/my-new-report.webp",
  "imageAlt": "圖片的文字描述",
  "pdf": "assets/reports/my-new-report.pdf"
}
```

`id` 會出現在網址裡，只用小寫英文、數字和 `-`，不能重複。首頁卡片、報告頁和報告總數會自動更新。
兩筆資料之間要有逗號，最後一筆後面不能有逗號。

## 放上 GitHub Pages

1. 建一個新的 repository，把這個資料夾的所有內容上傳。
2. **Settings → Pages → Branch** 選 `main` 和 `/ (root)`，按 Save。

## extras 資料夾

`extras/full-report-data/` 是舊網站程式裡存著、但畫面上沒有顯示的報告全文、表格和數據（JSON）。
網站沒有用到它，可以拿來練習用 JS 做表格或圖表；不需要的話可以整個刪掉。
