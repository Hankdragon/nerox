/**
 * About Me 頭像框：吉祥物偶爾闖進來把頭像推開，在框裡跳幾下後被擠出去
 * - 第一次捲到頭像時演一次，之後每 12～25 秒隨機一次
 * - 只在頭像在畫面上、分頁在前景時才會演；設定「減少動態效果」時不演
 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const avatar = document.querySelector<HTMLElement>('.avatar');

const fx = (window as any).__NEROX_FX ?? {};
const minMs = (fx.avatarMinSeconds ?? 12) * 1000;
const maxMs = Math.max(minMs, (fx.avatarMaxSeconds ?? 25) * 1000);

if (!reduce && avatar && fx.avatarIntruder !== false) {
  let visible = false;
  let started = false;
  let playing = false;

  const play = () => {
    if (playing || !visible || document.visibilityState !== 'visible') return;
    playing = true;
    avatar.classList.add('intrude');
    setTimeout(() => {
      avatar.classList.remove('intrude');
      playing = false;
    }, 3300);
  };

  const schedule = () => {
    setTimeout(() => { play(); schedule(); }, minMs + Math.random() * (maxMs - minMs));
  };

  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !started) {
      started = true;
      setTimeout(play, 1200);
      if (maxMs > 0) schedule();
    }
  }, { threshold: 0.6 }).observe(avatar);
}
