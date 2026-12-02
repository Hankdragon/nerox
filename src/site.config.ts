/**
 * Nerox 網站設定
 * 改這個檔案就能改網站上的個人資料，存檔推上 GitHub 後會自動重新部署。
 */
export const site = {
  siteName: 'Nerox',
  ownerName: 'Tingjung Lo',
  tagline: '', // 首頁名字下方的一句話，留空就不顯示

  // 關於我：一個字串是一個段落
  about: [
    '嗨，我是 Tingjung Lo。',
    '這裡是我的個人網站 Nerox，收錄我做過的專案、正在研究的技術，以及一些想法。歡迎看看，也歡迎來信聊聊。',
  ],

  location: 'Taiwan',
  skills: ['PHP', 'JavaScript', 'HTML / CSS', 'MySQL', 'Git', 'Astro'],
  github: 'https://github.com/Hankdragon',
  email: 'hank301645@gmail.com',

  // 首頁顯示「目前可接案／合作」
  available: false,

  /**
   * 聯絡表單送出的網址。
   * 留空：只顯示「寫信給我」按鈕（直接開啟 Email）。
   * 想要網頁表單：到 https://formspree.io 免費註冊、建立表單，
   * 把它給你的網址貼在這裡，例如 'https://formspree.io/f/abcdwxyz'。
   */
  contactEndpoint: '',
};
