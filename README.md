# Nerox

Tingjung Lo 的個人網站，用 [Astro](https://astro.build) 做成靜態網站，透過 GitHub Actions 自動部署到 GitHub Pages。

網址：https://hankdragon.github.io/nerox/

## 修改內容

不需要後台，直接在 GitHub 上改檔案、存檔（commit），網站大約一兩分鐘後就會自動更新。

| 想改什麼 | 改哪個檔案 |
| --- | --- |
| 名字、一句話介紹、關於我、技能、GitHub、Email（介紹和技能留空就不顯示） | `src/site.config.ts` |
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
3. 貼到 `src/site.config.ts` 的 `contactEndpoint`

留言會直接寄到你的信箱。

### 流量統計

在 `src/site.config.ts` 的 `analytics` 填一個就好：

- **GoatCounter**：到 [goatcounter.com](https://www.goatcounter.com) 免費註冊，填你選的代碼（例如 `nerox`）
- **Cloudflare Web Analytics**：在 Cloudflare 後台新增網站，填它給的 token

### 分享預覽圖

貼連結到 LINE、FB、Discord 時顯示的圖片是 `public/og.png`（1200×630）。

## 在自己電腦上跑

需要 Node.js 22 以上。

```bash
npm install
npm run dev      # 開發模式：http://localhost:4321/nerox/
npm run build    # 建置到 dist/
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
