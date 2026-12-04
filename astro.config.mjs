// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 部署到 GitHub Pages：https://hankdragon.github.io/nerox/
// 之後如果改用自己的網域（例如 nerox.dev），把 site 改成網域、base 改成 '/'
export default defineConfig({
  site: 'https://hankdragon.github.io',
  base: '/nerox',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', zh: 'zh-Hant' } },
    }),
  ],
});
