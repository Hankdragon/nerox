/**
 * 首頁時鐘：台北時間（GMT+8）和 UTC 並排，每秒更新
 * 樣式：「14 38 12 GMT+8, TAIPEI    06 38 12 UTC」
 * - 每次都對準下一個整秒，不會越跑越慢
 * - 分頁在背景、或首頁捲出畫面時暫停，省電
 * - 只有數字真的變了才改內容
 */
const box = document.querySelector<HTMLElement>('[data-clock]');

if (box) {
  const localEl = box.querySelector<HTMLTimeElement>('[data-clock-local]')!;
  const utcEl = box.querySelector<HTMLTimeElement>('[data-clock-utc]')!;
  const pad = (n: number) => String(n).padStart(2, '0');
  const hms = (d: Date) => `${pad(d.getUTCHours())} ${pad(d.getUTCMinutes())} ${pad(d.getUTCSeconds())}`;
  const iso = (d: Date) => d.toISOString().slice(0, 19);

  let timer = 0;
  let onScreen = true;

  const render = () => {
    const now = new Date();
    const tpe = new Date(now.getTime() + 8 * 3600 * 1000); // 台北 = UTC+8（沒有夏令時間）
    const local = hms(tpe);
    if (localEl.textContent !== local) {
      localEl.textContent = local;
      localEl.dateTime = `${iso(tpe)}+08:00`;
      utcEl.textContent = hms(now);
      utcEl.dateTime = `${iso(now)}Z`;
    }
  };

  const tick = () => {
    render();
    timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
  };
  const start = () => { if (!timer && onScreen && document.visibilityState === 'visible') tick(); };
  const stop = () => { clearTimeout(timer); timer = 0; };

  render();
  box.hidden = false;
  start();

  document.addEventListener('visibilitychange', () => (document.visibilityState === 'visible' ? start() : stop()));
  new IntersectionObserver(([en]) => {
    onScreen = en.isIntersecting;
    if (onScreen) start(); else stop();
  }).observe(box);
}
