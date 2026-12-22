# 網站設定

[← 回到 README](../README.md)

## 部署

每次推到 `main` 分支，GitHub Actions 會自動建置並部署到 GitHub Pages，設定在 `.github/workflows/deploy.yml`。

第一次使用要先到 repo 的 **Settings → Pages**，把 **Source** 設成 **GitHub Actions**。免費帳號的 GitHub Pages 只支援公開的 repo。

## 改用自己的網域

1. 在 `public/` 新增 `CNAME` 檔，內容寫你的網域，例如 `nerox.dev`
2. 把 `astro.config.mjs` 的 `site` 改成 `https://nerox.dev`，`base` 改成 `'/'`
3. 到網域商設定 DNS，再到 Settings → Pages 填入網域

## 聯絡表單

預設只有寄信和複製 Email 的按鈕。想讓訪客直接在網頁上留言：

1. 到 [Formspree](https://formspree.io) 註冊，建立一個表單
2. 複製它給你的網址，像 `https://formspree.io/f/abcdwxyz`
3. 貼到控制台的「聯絡表單網址」，或 `src/data/site.json` 的 `contactEndpoint`

留言會寄到你在 Formspree 設定的信箱。

## 流量統計

在控制台的「流量統計」，或 `src/data/site.json` 的 `analytics`，選一個填：

- **[GoatCounter](https://www.goatcounter.com)**：填註冊時選的代碼，例如 `nerox`
- **Cloudflare Web Analytics**：填 Cloudflare 後台給的 token

## Google 搜尋

網站已經有網站地圖和結構化資料。想讓 Google 更快收錄：

1. 打開 [Search Console](https://search.google.com/search-console)，新增資源，選「網址前置字元」，填 `https://hankdragon.github.io/nerox/`
2. 驗證方式選「HTML 標記」，複製 `content="..."` 引號裡那串
3. 貼到控制台的「Google Search Console 驗證碼」並儲存，等網站更新後回去按「驗證」
4. 驗證成功後，在「Sitemap」提交 `sitemap-index.xml`
