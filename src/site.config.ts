/**
 * Nerox 網站設定
 * 實際內容在 src/data/site.json（經歷在 src/data/timeline.json），
 * 可以直接改，也可以在控制台（/nerox/admin/）修改。
 */
import data from './data/site.json';
import timelineData from './data/timeline.json';

const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : d);
const str = (v: unknown) => (typeof v === 'string' ? v : '');
const list = (v: unknown) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string' && x.trim() !== '') : []) as string[];
const fx = (data.effects ?? {}) as Partial<typeof data.effects>;

export const site = {
  siteName: str(data.siteName) || 'Nerox',
  ownerName: str(data.ownerName),
  ownerNameZh: str(data.ownerNameZh),
  tagline: str(data.tagline),
  taglineEn: str(data.taglineEn),
  about: list(data.about),
  aboutEn: list(data.aboutEn),
  location: str(data.location),
  locationZh: str(data.locationZh),
  skills: list(data.skills),
  /** 頁尾吉祥物的台詞：點探頭的吉祥物時隨機說一句（和思想錄分開） */
  mascotLines: (Array.isArray((data as Record<string, unknown>).mascotLines) ? ((data as Record<string, unknown>).mascotLines as unknown[]) : [])
    .map((q) => {
      const r = (q ?? {}) as Record<string, unknown>;
      const zh = str(r.zh).trim(), en = str(r.en).trim();
      return { zh: zh || en, en: en || zh };
    })
    .filter((q) => q.zh),
  /** 個人思想錄：一篇可以有好幾段（換行分段），只顯示在 /thoughts/ 頁 */
  thoughts: (Array.isArray((data as Record<string, unknown>).thoughts) ? ((data as Record<string, unknown>).thoughts as unknown[]) : [])
    .map((q) => {
      const r = (q ?? {}) as Record<string, unknown>;
      const paras = (v: unknown) => str(v).split(/\n+/).map((s) => s.trim()).filter(Boolean);
      const zh = paras(r.zh), en = paras(r.en);
      // 沒寫英文就用中文，反之亦然
      return { zh: zh.length ? zh : en, en: en.length ? en : zh };
    })
    .filter((q) => q.zh.length > 0),
  github: str(data.github),
  discord: str((data as Record<string, unknown>).discord),
  email: str(data.email),
  contactEndpoint: str(data.contactEndpoint),
  googleVerification: str(data.googleVerification),
  analytics: {
    goatcounter: str(data.analytics?.goatcounter),
    cloudflareToken: str(data.analytics?.cloudflareToken),
  },
  effects: {
    splash: fx.splash !== false,
    whip: fx.whip !== false,
    whipMinSeconds: num(fx.whipMinSeconds, 15),
    whipMaxSeconds: Math.max(num(fx.whipMinSeconds, 15), num(fx.whipMaxSeconds, 30)),
    avatarIntruder: fx.avatarIntruder !== false,
    avatarMinSeconds: num(fx.avatarMinSeconds, 12),
    avatarMaxSeconds: Math.max(num(fx.avatarMinSeconds, 12), num(fx.avatarMaxSeconds, 25)),
    cursorEffects: fx.cursorEffects !== false,
  },
};

export type TimelineItem = {
  date: string;
  type: 'certificate' | 'competition' | 'coaching' | 'education' | 'other';
  title: string;
  title_en: string;
  org: string;
  org_en: string;
  category: string;
  category_en: string;
  result: string;
  result_en: string;
  link: string;
};

const TYPES = ['certificate', 'competition', 'coaching', 'education', 'other'];
export const timeline: TimelineItem[] = ((timelineData as { items?: unknown[] }).items ?? [])
  .map((raw) => {
    const r = (raw ?? {}) as Record<string, unknown>;
    return {
      date: str(r.date),
      type: (TYPES.includes(str(r.type)) ? str(r.type) : 'other') as TimelineItem['type'],
      title: str(r.title),
      title_en: str(r.title_en),
      org: str(r.org),
      org_en: str(r.org_en),
      category: str(r.category),
      category_en: str(r.category_en),
      result: str(r.result),
      result_en: str(r.result_en),
      link: str(r.link),
    };
  })
  .filter((i) => i.title || i.title_en);

export type Effects = typeof site.effects;
