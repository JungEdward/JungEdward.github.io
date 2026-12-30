# 給 AI 助手的網站說明

這是 Yu-Heng Jung 的個人學術網站：<https://jungedward.github.io>

- 純 HTML、CSS，沒有框架，也沒有建置步驟，改完檔案就是成品。
- 放在 GitHub Pages，`main` 分支一更新就會自動上線，通常需要一到兩分鐘。
- 網站內容用英文；跟網站主人溝通、寫程式註解用繁體中文。

## 工作方式

1. 先抓 `main` 的最新版再開始改，不要用舊的副本覆蓋。
2. 只改主人指定的地方，其他內容和版面保持原樣。
3. 上線前先讓主人看過預覽並同意，不要自行推送到 `main`。
4. 改完後，列出動了哪些檔案和哪些地方。

## 內容規則

- 不要自行新增、改寫或推測論文、學經歷、教學紀錄等事實。篇名、作者順序、年份、卷期、DOI 都要有來源，不確定就問主人。
- 這個 repo 是公開的。不要放電話、住址、密碼、審查中的稿件等不公開的資料，更換 CV 前也要先檢查。

## 檔案

| 檔案 | 內容 |
|---|---|
| `index.html` | 首頁：整幅照片、姓名、選單 |
| `about.html` | 照片與自我介紹 |
| `research.html` | 研究領域圖、博士論文、期刊論文、專書章節、進行中的研究 |
| `teaching.html` | 教學經歷，依學校分組 |
| `style.css` | 全站樣式，顏色、字體、寬度等設定集中在最上方 |
| `menu.js` | 首頁手機版選單的開關，只有首頁使用 |
| `files/CV.pdf` | 履歷，更新時沿用同一個檔名 |
| `images/hero.jpg` | 首頁大圖 |
| `images/portrait.jpg` | About 頁的個人照，正方形 |

`images/` 裡的 `cover-*.svg` 和 `hero.svg` 目前沒有任何頁面使用。

## 常見修改

**新增論文**：在 `research.html` 的 Publications 清單複製一個 `<li>`，最新的放最上面，格式如下。

```html
<li>
  <span class="when">年份</span>
  <div><h3><a href="https://doi.org/DOI">篇名</a></h3><p>作者一 and 作者二</p><p><cite>期刊名</cite>, 卷(期), 起頁–迄頁</p></div>
</li>
```

如果是新的期刊，`about.html` 裡列出期刊名稱的那句話也要一起更新，依字母順序排列。

**新增課程**：在 `teaching.html` 對應學校的清單複製一個 `<li>`，最新的放最上面。

**改研究領域圖**：文字在 `research.html` 的 `<text>` 裡，同時要更新 `<svg>` 的 `aria-label`。顏色是 `style.css` 的 `--venn-` 開頭變數。交集區域很窄，換成較長的名稱後要確認文字沒有超出範圍。

**新增分頁或改選單**：選單沒有共用檔案，每一頁都要改。`index.html` 有兩份選單，一份給電腦版，一份給手機版。目前所在頁面的連結要加 `aria-current="page"`。

**改聯絡方式**：`about.html`、`research.html`、`teaching.html` 的頁尾各有一份。

**改樣式**：優先調整 `style.css` 最上方的變數。只要動過 `style.css`，就把每一頁的 `style.css?v=數字` 都加 1，而且各頁要相同，否則訪客可能還會看到舊樣式。

## 設計原則

這些是主人已經決定的方向，除非主人要求，否則不要更動。

- 莫蘭迪色系：About 灰粉、Research 灰綠、Teaching 灰沙。
- 字體：標題用 Alegreya，內文用 Alegreya Sans。
- 首頁和內頁的版面不同。首頁是整幅照片加白色選單列；內頁是上方色帶加書籤式選單，電腦和手機都一樣。
- Research 頁的順序：研究領域圖、Dissertation、Publications、Book chapter、In progress。
- 研究領域圖的三個圓要容易區分，色弱的讀者也要看得出來。

## 上線前檢查

- 在電腦寬度（約 1280px）和手機寬度（約 375px、320px）各看一次，不能出現左右捲動。
- 圖片、站內連結、DOI 連結都能開啟。
- 文字和底色的對比至少 4.5:1。
- 上線後如果看到舊畫面，先強制重新整理。GitHub Pages 會讓瀏覽器暫存檔案 10 分鐘。
