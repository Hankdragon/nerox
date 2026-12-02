/**
 * Nerox 網站設定
 * 實際內容在 src/data/site.json，可以直接改，也可以在控制台（/nerox/admin/）修改。
 */
import data from './data/site.json';

const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : d);
const fx = (data.effects ?? {}) as Partial<typeof data.effects>;

export const site = {
  siteName: data.siteName || 'Nerox',
  ownerName: data.ownerName || '',
  tagline: data.tagline ?? '',
  about: (data.about ?? []) as string[],
  location: data.location ?? '',
  skills: (data.skills ?? []) as string[],
  github: data.github ?? '',
  email: data.email ?? '',
  contactEndpoint: data.contactEndpoint ?? '',
  analytics: {
    goatcounter: data.analytics?.goatcounter ?? '',
    cloudflareToken: data.analytics?.cloudflareToken ?? '',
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

export type Effects = typeof site.effects;
