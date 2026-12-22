# 安全性

[← 回到 README](../README.md)

- **內容安全政策（CSP）**：網頁只能執行自己網站的程式，內嵌程式用雜湊值逐一放行。啟用流量統計或聯絡表單時，`astro.config.mjs` 會自動加上需要的網域。
- **控制台**：Sveltia CMS 固定版本並檢查檔案雜湊（SRI），CDN 上的檔案被竄改時，瀏覽器會擋下來。控制台也不能被嵌進其他網站。
- **GitHub Actions**：外部 Action 都固定在特定 commit，每個工作只拿需要的權限。
- **套件更新**：Dependabot 會定期檢查套件和 Action，有新版就自動開 PR。
- **建置前檢查**：型別檢查沒過就不會部署。
- **對外連結**：都加上 `noopener noreferrer`。

GitHub Pages 不能自訂 HTTP 標頭，所以沒辦法設定 `X-Frame-Options` 這類標頭。HTTPS 由 GitHub Pages 提供。
