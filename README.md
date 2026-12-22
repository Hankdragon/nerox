# Nerox

這是 Tingjung Lo 的個人網站，放自我介紹、競賽經歷和作品。

*The source code of Tingjung Lo's personal website: about me, competitions and projects. Available in English and Chinese.*

**網站：https://hankdragon.github.io/nerox/**

<a href="https://hankdragon.github.io/nerox/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.webp" />
    <img src="docs/images/home-light.webp" alt="Nerox 首頁：米白色的吉祥物站在畫面中間，下面是網站名稱、台北時間和最後更新日期" width="800" />
  </picture>
</a>

## 特色

- **中英文同一個網址**：預設英文，右上角一鍵切換，會記住你的選擇
- **淺色、系統、深色**三種主題，用滑動開關切換
- **會動的吉祥物**：眼睛跟著游標走、會眨眼，偶爾還會搗蛋
- **手機、平板、電腦**都能看；系統設定「減少動態效果」時，動畫會自動關掉
- **不用改程式也能更新**：從網頁控制台改內容，存檔後自動上線

## 用了什麼

| 用途 | 技術 |
| --- | --- |
| 網站 | [Astro](https://astro.build)（靜態網站）、TypeScript、CSS |
| 內容控制台 | [Sveltia CMS](https://github.com/sveltia/sveltia-cms) |
| 部署與主機 | GitHub Actions、GitHub Pages |

沒有資料庫，也沒有後端伺服器。

## 在自己電腦上跑

需要 Node.js 22（22.23.4 以上）。

```bash
git clone https://github.com/Hankdragon/nerox.git
cd nerox
npm install
npm run dev
```

然後打開 http://localhost:4321/nerox/ 。

| 指令 | 做什麼 |
| --- | --- |
| `npm run dev` | 開發模式，改檔案會即時更新 |
| `npm run check` | 型別檢查 |
| `npm run build` | 先做型別檢查，再把網站建置到 `dist/` |
| `npm run preview` | 預覽建置好的網站 |

## 資料夾

```text
src/
  data/               個人資料、經歷（JSON）
  content/projects/   作品，一個 .md 檔就是一個作品
  components/         頁面區塊和元件
  layouts/            共用的頁首、頁尾
  pages/              各個網頁
  scripts/            語言切換、時鐘、吉祥物動畫
  styles/             顏色和版面
public/               圖片、網站圖示，還有控制台（admin/）
docs/                 說明文件
```

## 說明文件

這幾份是維護網站用的：

- [修改網站內容](docs/editing.md)：登入控制台、改個人資料、新增作品和經歷
- [網站設定](docs/setup.md)：部署、自己的網域、聯絡表單、流量統計、Google 搜尋
- [安全性](docs/security.md)：網站做了哪些防護

## 聯絡

[hank301645@gmail.com](mailto:hank301645@gmail.com) · [GitHub @Hankdragon](https://github.com/Hankdragon)
