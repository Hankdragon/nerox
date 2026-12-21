import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 作品：每個作品是 src/content/projects/ 裡的一個 .md 檔
 * 中文欄位（title、summary、tech）是預設，_en 結尾的是英文版；沒填英文就顯示中文
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string().default(''),
    summary: z.string().default(''),
    summary_en: z.string().default(''),
    tech: z.array(z.string()).default([]),
    tech_en: z.array(z.string()).default([]),
    url: z.string().optional(),   // 作品網址
    repo: z.string().optional(),  // 原始碼網址
    notion: z.string().optional(), // Notion 筆記網址
    image: z.string().optional(), // 放在 public/projects/ 的圖片檔名
    order: z.number().default(100), // 數字小的排前面
    draft: z.boolean().default(false), // true 就不會出現在網站上
  }),
});

export const collections = { projects };
