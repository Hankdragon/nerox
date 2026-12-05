// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import siteData from './src/data/site.json' with { type: 'json' };

// 部署到 GitHub Pages：https://hankdragon.github.io/nerox/
// 之後如果改用自己的網域（例如 nerox.dev），把 site 改成網域、base 改成 '/'

/* ---------- 內容安全政策（CSP） ----------
 * 只允許載入自己網站的程式和樣式；有開流量統計或聯絡表單時，才額外放行那幾個網域。
 * 頁面裡的內嵌程式由 Astro 自動算雜湊值放行，其他來源的程式一律擋下。
 */
const analytics = siteData.analytics ?? {};
const goat = /^[a-z0-9-]+$/i.test(analytics.goatcounter ?? '') ? analytics.goatcounter : '';
const cfToken = /^[a-f0-9]{32}$/i.test(analytics.cloudflareToken ?? '') ? analytics.cloudflareToken : '';
const formOrigin = (() => {
  try {
    const u = new URL(siteData.contactEndpoint ?? '');
    return u.protocol === 'https:' ? u.origin : '';
  } catch {
    return '';
  }
})();

const scriptSources = [
  ...(goat ? ['https://gc.zgo.at'] : []),
  ...(cfToken ? ['https://static.cloudflareinsights.com'] : []),
];
const connectSources = [
  "'self'",
  ...(goat ? [`https://${goat}.goatcounter.com`] : []),
  ...(cfToken ? ['https://cloudflareinsights.com'] : []),
  ...(formOrigin ? [formOrigin] : []),
];

export default defineConfig({
  site: 'https://hankdragon.github.io',
  base: '/nerox',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      // 中英文同一個網址，/zh/ 只是轉址頁，不放進網站地圖
      filter: (page) => !page.includes('/zh/'),
    }),
  ],
  security: {
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        `connect-src ${connectSources.join(' ')}`,
        `form-action 'self'${formOrigin ? ` ${formOrigin}` : ''}`,
        "base-uri 'self'",
        "object-src 'none'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: {
        resources: ["'self'", ...scriptSources],
      },
      styleDirective: {
        // 標題字母動畫用到 style="--i:0" 這類屬性
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
});
