# Idea Desk — 3D Portfolio

A candy-colored 3D desk you can click around: project cards on the computer, a capstone magazine, a shelf of skill books, an envelope with contact details, music on the headphones, drawers with a squeaky rubber duck, and more.

**▶ Live: https://lhy4290.github.io/desktop3d/**

Built with plain HTML, CSS and [Three.js](https://threejs.org/) (loaded from a CDN). No build step, no npm.

---

## 檔案結構

```
index.html            頁面骨架 + 雜誌內容（<template id="magPages">）
css/style.css         所有樣式
js/main.js            3D 場景與互動（一般不用改）
js/data/projects.js   ← 電腦螢幕上的作品小卡
js/data/skills.js     ← 書架上的技能書與證照
js/data/profile.js    ← 名字、GitHub 帳號、聯絡方式、燈泡點子
img/                  雜誌用的圖片
```

日常更新只需要改 `js/data/` 裡的三個檔案。

---

## 新增一個作品

打開 `js/data/projects.js`，把下面這段貼到 `PROJECTS = [` 的**最上面**（越新的放越前面），再改成你的內容：

```js
  {
    repo: 'my-new-repo',          // GitHub repo 名稱，連結會自動變成 github.com/lhy4290/my-new-repo
    title: 'My New Project',      // 小卡標題
    cat: 'ai',                    // 分類：'ai'、'data' 或 'sys'（見檔案下方 CATEGORIES）
    lang: 'Python',               // 選填：主要語言（會顯示彩色圓點）
    badge: 'Hackathon',           // 選填：右上角的小標籤
    sum: 'One or two sentences on what it does.',
    tags: ['Tag 1', 'Tag 2'],     // 選填：小標籤
  },
```

- 每個物件後面要有逗號 `,`。
- 作品不在 GitHub 上？加一行 `url: 'https://...'`，小卡就會連到那個網址。
- 想新增分類：在同一個檔案的 `CATEGORIES` 加一組 `['key', 'Label']`，作品的 `cat` 填那個 key。
- 語言圓點是灰色：在 `LANGUAGE_COLORS` 加上那個語言和顏色。

小卡數量、篩選按鈕都會自動更新。

## 新增或修改技能書

打開 `js/data/skills.js`，每個 `{ ... }` 是書架上的一本書。

- `spine`：書背上的字，大約 8 個字元以內。
- `items`：右頁的清單，6 行剛好放得下。
- 證照書會根據 `CERTS` 自動產生，新拿到證照就加進 `CERTS`。
- 書架大約放得下 7 本書（6 本技能 + 1 本證照）。要再多放，需要調整 `js/main.js` 裡書架的大小（搜尋 `book rack`）。

## 修改聯絡方式

打開 `js/data/profile.js`，修改 `contacts`。`copy: true` 會出現「Copy」按鈕，其他會變成可點的連結。

## 修改雜誌內容

雜誌在 `index.html` 的 `<template id="magPages">` 裡，每個 `<section class="pg">` 是一頁。圖片放在 `img/`。

---

## 在自己電腦上預覽

這個網站用了 JavaScript 模組，**直接雙擊 index.html 打不開**，需要開一個本機伺服器。在專案資料夾裡執行：

```
python -m http.server 8000
```

然後用瀏覽器打開 http://localhost:8000

## GitHub Pages

Live site: **https://lhy4290.github.io/desktop3d/**

第一次開啟：到 repo 的 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 Save，等一兩分鐘網站就會出現。

之後每次改完檔案、推到 `main`（或在 GitHub 網頁上直接編輯 `js/data/projects.js` 再 Commit），網站會自動更新。

---

The music is synthesized live in the browser (original melodies, no audio files). The 3D models are built from simple shapes in code, so there are no model files either.
