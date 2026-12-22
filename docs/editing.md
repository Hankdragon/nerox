# 修改網站內容

[← 回到 README](../README.md)

有兩種改法：用控制台（不用碰程式碼），或直接改檔案。兩種都會提交到這個 repo，一兩分鐘後網站自動更新。

## 用控制台

網址：https://hankdragon.github.io/nerox/admin/

可以改個人資料、經歷、作品（含上傳封面圖）和特效開關。大部分欄位有中文和英文兩格，英文沒填的話，英文版會顯示中文。改完按「Save」。

### 第一次登入：建立 GitHub 權杖

控制台只有能寫入這個 repo 的人才能用。

1. 打開 https://github.com/settings/personal-access-tokens/new （Fine-grained token）
2. Token name 隨便取，例如 `nerox-admin`，再選 Expiration（期限）
3. Repository access 選 **Only select repositories**，再選 `Hankdragon/nerox`
4. Permissions → Repository permissions → **Contents** 設成 **Read and write**
5. 按 Generate token，複製權杖
6. 到控制台按 **Sign In Using Access Token**，貼上權杖

> 權杖只存在你這台瀏覽器裡。不要給別人，也不要貼到其他網頁或程式碼裡。萬一外流，到同一個設定頁刪掉它。

## 直接改檔案

| 想改什麼 | 改哪裡 |
| --- | --- |
| 名字、所在地、聯絡方式、特效開關等 | `src/data/site.json` |
| 經歷 | `src/data/timeline.json` |
| 作品 | `src/content/projects/` 裡的 `.md` 檔 |
| 作品封面圖 | `public/projects/` |
| 選單、按鈕等介面文字（中英） | `src/i18n.ts` |
| 顏色、版面 | `src/styles/global.css` |
| 吉祥物、頭像 | `public/mascot*.png`、`public/avatar*.webp` |
| 網站圖示 | `public/favicon.png`、`public/apple-touch-icon.png` |
| 貼連結時的預覽圖（1200×630） | `public/og.png` |

### 新增作品

在 `src/content/projects/` 新增一個檔案，例如 `my-app.md`：

```md
---
title: 我的 App
title_en: My App
summary: 一兩句話介紹：背景、你做了什麼、成果。
summary_en: One or two sentences about it.
tech: [PHP, MySQL]
tech_en: [PHP, MySQL]
url: https://example.com
repo: https://github.com/Hankdragon/my-app
notion: https://example.notion.site/my-app
image: my-app.webp
order: 5
---
```

只有 `title` 必填，其他都可以不寫。

- `image`：放在 `public/projects/` 的檔名，建議 16:9，例如 1200×675
- `notion`：要先在 Notion 按「分享 → 發佈到網路」，再貼 `notion.site` 的網址
- `order`：數字越小排越前面
- `draft: true`：先藏起來，不顯示在網站上

`src/content/projects/` 裡的每個 `.md` 都會變成網站上的一個作品，所以不要把說明文件放在那裡。

### 新增經歷

在 `src/data/timeline.json` 的 `items` 加一筆。排列順序就是網站上的順序：

```json
{
  "date": "2026",
  "type": "competition",
  "title": "競賽名稱",
  "title_en": "Competition name",
  "org": "主辦單位",
  "org_en": "Organizer",
  "category": "組別",
  "category_en": "Category",
  "result": "第三名",
  "result_en": "3rd Place",
  "link": "https://example.com"
}
```

- `type`：`certificate`（證照）、`competition`（競賽）、`coaching`（選手培訓）、`education`（學歷）、`other`（其他）
- `result` 有名次、入選、獎項或合格時，會自動變成有星號的橘色徽章
