/**
 * 中英文介面文字與共用工具
 * 英文版在 /nerox/，中文版在 /nerox/zh/
 */
export type Lang = 'en' | 'zh';

export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** 某語言的網址，例如 href('zh', 'projects/foo/') → /nerox/zh/projects/foo/ */
export const href = (lang: Lang, path = '') => `${BASE}${lang === 'zh' ? '/zh' : ''}/${path}`;

/** 依語言挑內容；缺翻譯時用另一種語言補 */
export function pick<T>(lang: Lang, zh: T | undefined | null, en: T | undefined | null): T | undefined {
  const empty = (v: unknown) => v == null || v === '' || (Array.isArray(v) && v.length === 0);
  if (lang === 'en') return (empty(en) ? zh : en) ?? undefined;
  return (empty(zh) ? en : zh) ?? undefined;
}

export const htmlLang = (lang: Lang) => (lang === 'zh' ? 'zh-Hant' : 'en');

export const ui = {
  en: {
    skip: 'Skip to content',
    navMain: 'Main',
    navFooter: 'Footer',
    nav: { home: 'Home', about: 'About Me', timeline: 'Experience', projects: 'Projects', contact: 'Contact', thoughts: 'Thoughts' },
    langSwitch: '中文',
    langSwitchLabel: '切換成中文',
    themeLabel: 'Theme',
    theme: { system: 'System', light: 'Light', dark: 'Dark' },
    aboutCue: 'About Me',
    eyebrow: { about: 'about me', timeline: 'experience', projects: 'projects', contact: 'contact' },
    h: { about: 'About Me', timeline: 'Experience', projects: 'Projects', contact: 'Contact' },
    locationKey: 'location',
    projectsEmpty: 'Projects coming soon.',
    timelineEmpty: 'Coming soon.',
    visitGithub: 'Visit my GitHub',
    website: 'Website',
    github: 'GitHub',
    sendEmail: 'Send Email',
    copy: 'Copy',
    copied: 'Copied ✓',
    formName: 'Name',
    formEmail: 'Email',
    formMessage: 'Message',
    formSend: 'Send Message',
    formOr: 'or email',
    formOkTitle: 'Message sent!',
    formOkText: "Thanks for reaching out. I'll get back to you soon.",
    formError: 'Something went wrong. Please try again later, or email me directly.',
    timelineType: { certificate: 'Certificate', competition: 'Competition', coaching: 'Coaching', education: 'Education', other: 'Other' },
    mascotLabel: 'Nerox mascot. Press to make it jump',
    nfTitle: 'Page not found',
    nfText: 'The link may be broken, or the page may have moved.',
    nfBack: 'Back to Home',
    personalSite: (name: string) => `Personal website of ${name}`,
  },
  zh: {
    skip: '跳到主要內容',
    navMain: '主選單',
    navFooter: '頁尾選單',
    nav: { home: '首頁', about: '關於我', timeline: '經歷', projects: '作品', contact: '聯絡', thoughts: '個人思想錄' },
    langSwitch: 'EN',
    langSwitchLabel: 'EN — Switch to English',
    themeLabel: '主題',
    theme: { system: '跟隨系統', light: '淺色', dark: '深色' },
    aboutCue: '關於我',
    eyebrow: { about: 'about me', timeline: 'experience', projects: 'projects', contact: 'contact' },
    h: { about: '關於我', timeline: '經歷', projects: '作品', contact: '聯絡我' },
    locationKey: 'location',
    projectsEmpty: '作品還在準備中。',
    timelineEmpty: '準備中。',
    visitGithub: '去看我的 GitHub',
    website: '網站',
    github: 'GitHub',
    sendEmail: '寫信給我',
    copy: '複製',
    copied: '已複製 ✓',
    formName: '名字',
    formEmail: 'Email',
    formMessage: '想說的話',
    formSend: '送出',
    formOr: '或直接寫信到',
    formOkTitle: '收到你的訊息了！',
    formOkText: '謝謝你的留言，我會盡快回覆。',
    formError: '送出失敗了，請稍後再試，或直接寫信給我。',
    timelineType: { certificate: '證照', competition: '競賽', coaching: '選手培訓', education: '學歷', other: '其他' },
    mascotLabel: 'Nerox 吉祥物，按一下會跳',
    nfTitle: '找不到這個頁面',
    nfText: '可能是網址打錯了，或頁面已經搬走。',
    nfBack: '回到首頁',
    personalSite: (name: string) => `${name} 的個人網站`,
  },
} as const;

export type UI = (typeof ui)['en'];
export const t = (lang: Lang) => ui[lang] as UI;
