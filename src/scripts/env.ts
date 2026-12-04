/**
 * 瀏覽器端共用設定：使用者是否要求減少動態效果、控制台設定的特效開關
 */
import type { Effects } from '../site.config';

declare global {
  interface Window {
    __NEROX_FX?: Partial<Effects>;
  }
}

export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const fx: Partial<Effects> = window.__NEROX_FX ?? {};

/** 兩個秒數設定轉成毫秒範圍（最短 ≤ 最長） */
export const msRange = (min: number | undefined, max: number | undefined, dMin: number, dMax: number) => {
  const lo = Math.max(0, (min ?? dMin) * 1000);
  return [lo, Math.max(lo, (max ?? dMax) * 1000)] as const;
};
