/**
 * 首頁時鐘：台北時間（GMT+8）和 UTC 並排，每秒更新
 * 樣式：「14 38 12 GMT+8, TAIPEI    06 38 12 UTC」
 */
const box = document.querySelector<HTMLElement>('[data-clock]');

if (box) {
  const localEl = box.querySelector<HTMLTimeElement>('[data-clock-local]')!;
  const utcEl = box.querySelector<HTMLTimeElement>('[data-clock-utc]')!;
  const pad = (n: number) => String(n).padStart(2, '0');

  const render = () => {
    const now = new Date();
    const t = new Date(now.getTime() + 8 * 3600 * 1000); // 台北 = UTC+8（沒有夏令時間）
    localEl.textContent = `${pad(t.getUTCHours())} ${pad(t.getUTCMinutes())} ${pad(t.getUTCSeconds())}`;
    utcEl.textContent = `${pad(now.getUTCHours())} ${pad(now.getUTCMinutes())} ${pad(now.getUTCSeconds())}`;
    utcEl.dateTime = now.toISOString().slice(0, 19) + 'Z';
    localEl.dateTime = `${t.toISOString().slice(0, 19)}+08:00`;
  };

  render();
  box.hidden = false;

  // 對齊到整秒再開始每秒更新，數字跳動才會準
  setTimeout(() => {
    render();
    setInterval(render, 1000);
  }, 1000 - (Date.now() % 1000));
}
