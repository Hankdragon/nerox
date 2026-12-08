/**
 * 首頁日期時間：顯示台北時間（Tingjung 所在地），每秒更新，跟著中英切換
 */
import { currentLang } from './lang';
import { reduceMotion } from './env';

const box = document.querySelector<HTMLElement>('[data-clock]');

if (box) {
  const dateEl = box.querySelector<HTMLElement>('[data-clock-date]')!;
  const timeEl = box.querySelector<HTMLTimeElement>('[data-clock-time]')!;
  const TZ = 'Asia/Taipei';

  const parts = (d: Date, locale: string, opts: Intl.DateTimeFormatOptions) =>
    Object.fromEntries(new Intl.DateTimeFormat(locale, { timeZone: TZ, ...opts }).formatToParts(d).map((p) => [p.type, p.value]));

  const render = () => {
    const now = new Date();
    const lang = currentLang();
    const n = parts(now, 'en-US', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
    const weekday = new Intl.DateTimeFormat(lang === 'zh' ? 'zh-TW' : 'en-US', { timeZone: TZ, weekday: lang === 'zh' ? 'long' : 'short' }).format(now);

    dateEl.textContent = lang === 'zh'
      ? `${n.year}.${n.month}.${n.day} ${weekday}`
      : `${n.year}.${n.month}.${n.day} ${weekday.toUpperCase()}`;
    // 時、分、秒中間的冒號會閃
    timeEl.innerHTML = `${n.hour}<i>:</i>${n.minute}<i>:</i><b>${n.second}</b>`;
    timeEl.dateTime = `${n.year}-${n.month}-${n.day}T${n.hour}:${n.minute}:${n.second}+08:00`;
  };

  render();
  box.hidden = false;
  if (reduceMotion) box.classList.add('still');

  // 對齊到整秒再開始每秒更新，數字跳動才會準
  setTimeout(() => {
    render();
    setInterval(render, 1000);
  }, 1000 - (Date.now() % 1000));

  document.addEventListener('nerox:lang', render);
}
