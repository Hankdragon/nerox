/**
 * Nerox 網站設定
 * 改這個檔案就能改網站上的個人資料，存檔推上 GitHub 後會自動重新部署。
 */
export const site = {
  siteName: 'Nerox',
  ownerName: 'Tingjung Lo',
  tagline: '', // 首頁名字下方的一句話，留空就不顯示

  // 關於我：一個字串是一個段落
  about: [] as string[],

  location: 'Taiwan',
  skills: [] as string[], // 例如 ['PHP', 'JavaScript']，留空就不顯示
  github: 'https://github.com/Hankdragon',
  email: 'hank301645@gmail.com',


  /**
   * 聯絡表單送出的網址。
   * 留空：只顯示「寫信給我」按鈕（直接開啟 Email）。
   * 想要網頁表單：到 https://formspree.io 免費註冊、建立表單，
   * 把它給你的網址貼在這裡，例如 'https://formspree.io/f/abcdwxyz'。
   */
  contactEndpoint: '',

  /**
   * 流量統計（二選一，都留空就不統計）
   * GoatCounter：到 https://www.goatcounter.com 免費註冊，填你選的代碼，例如 'nerox'
   * Cloudflare Web Analytics：在 Cloudflare 後台新增網站後，填它給的 token
   */
  analytics: {
    goatcounter: '',
    cloudflareToken: '',
  },
};
