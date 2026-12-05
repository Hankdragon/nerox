/**
 * 中英切換（同一個網址）
 * - <head> 裡的小程式已經先決定好語言（網址 ?lang= → 記住的選擇 → 預設英文），避免畫面閃一下
 * - 這裡負責：按鈕切換、記住選擇、更新跟語言有關的屬性（aria-label、title 等）
 * 屬性寫法：data-i18n="aria-label,title" data-en-aria-label="…" data-zh-aria-label="…"
 */
type Lang = 'en' | 'zh';
const root = document.documentElement;
const KEY = 'nerox-lang';

export const currentLang = (): Lang => (root.dataset.lang === 'zh' ? 'zh' : 'en');

function apply(lang: Lang, save: boolean) {
  root.dataset.lang = lang;
  root.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    for (const attr of (el.dataset.i18n ?? '').split(',').map((s) => s.trim()).filter(Boolean)) {
      const v = el.getAttribute(`data-${lang}-${attr}`);
      if (v != null) el.setAttribute(attr, v);
    }
  });
  if (save) {
    try { localStorage.setItem(KEY, lang); } catch {}
  }
  document.dispatchEvent(new CustomEvent('nerox:lang', { detail: lang }));
}

document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => apply(currentLang() === 'en' ? 'zh' : 'en', true));
});

apply(currentLang(), false);
