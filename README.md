# Nerox

Tingjung Lo 的個人網站，用 [Astro](https://astro.build) 做成靜態網站，透過 GitHub Actions 自動部署到 GitHub Pages。

網址：https://hankdragon.github.io/nerox/ （中英文同一個網址，預設英文，右上角「中文／EN」切換並記住選擇；網址加 `?lang=zh` 可以直接打開中文）

## 控制台（不用改程式碼）

網址：https://hankdragon.github.io/nerox/admin/

在控制台可以改個人資料、經歷（證照、競賽、選手培訓）、新增／編輯作品（含上傳封面圖），以及開關起始畫面、甩鞭子、頭像彩蛋、滑鼠特效，並調整它們出現的間隔。大部分欄位都有中文和英文兩格，英文沒填的話英文版會顯示中文。按「Save」後會直接提交到這個 repo，網站一兩分鐘後自動更新。

### 第一次登入：建立 GitHub 權杖

1. 打開 https://github.com/settings/personal-access-tokens/new （Fine-grained token）
2. Token name 隨便取，例如 `nerox-admin`；Expiration 選你想要的期限
3. Repository access 選 **Only select repositories** → 選 `Hankdragon/nerox`
4. Permissions → Repository permissions → **Contents** 設成 **Read and write**
5. 按 Generate token，複製權杖
6. 到控制台按 **Sign In Using Access Token**，貼上權杖

權杖只存在你這台瀏覽器裡。不要把權杖給別人，也不要貼到任何網頁或程式碼裡；外流了就到同一個設定頁把它刪掉。

## 修改內容（直接改檔案）

不需要後台，直接在 GitHub 上改檔案、存檔（commit），網站大約一兩分鐘後就會自動更新。

| 想改什麼 | 改哪個檔案 |
| --- | --- |
| 名字、一句話介紹、關於我、技能、GitHub、Email、特效開關 | `src/data/site.json` |
| 經歷（證照、競賽、選手培訓） | `src/data/timeline.json` |
| 介面文字（中英） | `src/i18n.ts`（切換邏輯在 `src/scripts/lang.ts`） |
| 新增／修改作品 | `src/content/projects/` 裡的 `.md` 檔 |
| 作品封面圖 | 放到 `public/projects/`，再在作品檔寫 `image: 檔名.png` |
| 吉祥物、網站小圖示、分享預覽圖 | `public/mascot.png`、`public/favicon.png`、`public/og.png` |
| 顏色、版面 | `src/styles/global.css` |

### 新增一個作品

在 `src/content/projects/` 新增一個檔案，例如 `my-app.md`：

```md
---
title: 我的 App
summary: 一兩句話介紹：背景、你做了什麼、成果。
tech: [PHP, MySQL, Vue]
url: https://example.com
repo: https://github.com/Hankdragon/my-app
image: my-app.png
order: 2
---
```

- `order`：數字越小排越前面
- `draft: true`：先藏起來，不顯示在網站上
- `url`、`repo`、`image` 都可以不寫

### 聯絡表單

預設只顯示「寫信給我」和「複製 Email」按鈕。想要可以直接在網頁上留言的表單：

1. 到 [Formspree](https://formspree.io) 免費註冊，建立一個表單
2. 複製它給你的網址（像 `https://formspree.io/f/abcdwxyz`）
3. 貼到控制台「網站設定」的聯絡表單網址（或 `src/data/site.json` 的 `contactEndpoint`）

留言會直接寄到你的信箱。

### 流量統計

在控制台「網站設定 → 流量統計」（或 `src/data/site.json` 的 `analytics`）填一個就好：

- **GoatCounter**：到 [goatcounter.com](https://www.goatcounter.com) 免費註冊，填你選的代碼（例如 `nerox`）
- **Cloudflare Web Analytics**：在 Cloudflare 後台新增網站，填它給的 token

### Google 搜尋（Search Console）

網站已經有網站地圖（`/nerox/sitemap-index.xml`）和個人結構化資料。要讓 Google 更快收錄：

1. 打開 https://search.google.com/search-console ，新增資源，選「網址前置字元」，填 `https://hankdragon.github.io/nerox/`
2. 驗證方式選「HTML 標記」，複製 `content="..."` 引號裡那串
3. 貼到控制台「網站設定 → Google Search Console 驗證碼」並儲存，等網站更新後回去按「驗證」
4. 驗證成功後，在左邊「Sitemap」填 `sitemap-index.xml` 提交

### 分享預覽圖

貼連結到 LINE、FB、Discord 時顯示的圖片是 `public/og.png`（1200×630）。

## 安全性

- **內容安全政策（CSP）**：每一頁都只允許執行自己網站的程式；頁面裡的內嵌程式用雜湊值逐一放行。開了流量統計或聯絡表單時，`astro.config.mjs` 會自動放行那幾個網域。
- **控制台**：Sveltia CMS 固定在 5.3.0 版並檢查檔案雜湊（SRI），CDN 上的檔案被竄改會被瀏覽器擋下；控制台也不能被其他網站嵌進框架。
- **GitHub Actions**：外部 Action 都固定在特定 commit，權限只給必要的部分；Dependabot 每週檢查套件和 Action 的安全更新並自動開 PR。
- **建置前型別檢查**：`npm run build` 會先跑 `astro check`，有錯誤就不會部署。
- 對外連結都加上 `noopener noreferrer`，結構化資料會跳脫特殊字元。

GitHub Pages 不能自訂 HTTP 標頭，所以 `X-Frame-Options`、`Strict-Transport-Security` 這類標頭沒辦法設定；HTTPS 由 GitHub Pages 自動提供。

## 在自己電腦上跑

需要 Node.js 22 以上。

```bash
npm install
npm run dev      # 開發模式：http://localhost:4321/nerox/
npm run check    # 型別檢查
npm run build    # 型別檢查後建置到 dist/
npm run preview  # 預覽建置結果
```

## 部署設定（只要做一次）

1. 到 repo 的 **Settings → Pages**
2. **Source** 選 **GitHub Actions**
3. 之後每次推到 `main` 分支都會自動部署

> 免費帳號的 GitHub Pages 只支援 **Public** repo。

### 改用自己的網域

1. 在 `public/` 新增 `CNAME` 檔，內容寫你的網域（例如 `nerox.dev`）
2. 把 `astro.config.mjs` 的 `site` 改成 `https://nerox.dev`，`base` 改成 `'/'`
3. 到網域商設定 DNS，並在 Settings → Pages 填入網域
