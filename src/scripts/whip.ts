/**
 * 首頁：吉祥物拿出鞭子抽一下 Nerox 文字
 * - 進入首頁（起始畫面結束後）自動抽一次
 * - 之後每 15～30 秒隨機再抽一次，只在首頁畫面看得到、分頁在前景時才會抽
 * - 點 Nerox 文字：文字震一下、閃橘光、冒火花（不會出鞭子）
 * 設定「減少動態效果」時不播放。
 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero = document.querySelector<HTMLElement>('.hero-center');
const mascot = document.querySelector<HTMLElement>('.hero-center .hero-mascot');
const title = document.querySelector<HTMLElement>('.hero-center .hero-title');

const fx = (window as any).__NEROX_FX ?? {};
const whipOn = fx.whip !== false;
const minMs = (fx.whipMinSeconds ?? 15) * 1000;
const maxMs = Math.max(minMs, (fx.whipMaxSeconds ?? 30) * 1000);

if (!reduce && hero && mascot && title) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.classList.add('whip-layer');
  svg.setAttribute('aria-hidden', 'true');
  const handle = document.createElementNS(NS, 'path');
  handle.classList.add('whip-handle');
  const lash = document.createElementNS(NS, 'path');
  lash.classList.add('whip-lash');
  const tip = document.createElementNS(NS, 'circle');
  tip.classList.add('whip-tip');
  tip.setAttribute('r', '3.5');
  svg.append(lash, handle, tip);
  hero.appendChild(svg);

  type P = { x: number; y: number };
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const lp = (a: P, b: P, t: number): P => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
  const easeIn = (t: number) => t * t * t;
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // 位置都相對於 hero 區塊
  const geom = () => {
    const h = hero.getBoundingClientRect();
    const m = mascot.getBoundingClientRect();
    const t = title.getBoundingClientRect();
    const hand: P = { x: m.left - h.left + m.width * 0.93, y: m.top - h.top + m.height * 0.62 };
    const target: P = { x: t.left - h.left + t.width * 0.5, y: t.top - h.top + t.height * 0.42 };
    return { hand, target, s: m.width / 250 }; // s：依吉祥物大小縮放
  };

  const draw = (hand: P, ctrl: P, end: P, s: number, alpha: number) => {
    lash.setAttribute('d', `M${hand.x},${hand.y} Q${ctrl.x},${ctrl.y} ${end.x},${end.y}`);
    handle.setAttribute('d', `M${hand.x - 6 * s},${hand.y + 12 * s} L${hand.x + 8 * s},${hand.y - 12 * s}`);
    tip.setAttribute('cx', String(end.x));
    tip.setAttribute('cy', String(end.y));
    svg.style.opacity = String(alpha);
  };

  const burst = (at: P) => {
    for (let i = 0; i < 10; i++) {
      const s = document.createElement('span');
      s.className = 'whip-spark';
      const ang = Math.random() * Math.PI * 2;
      const d = 30 + Math.random() * 60;
      s.style.left = `${at.x}px`;
      s.style.top = `${at.y}px`;
      s.style.setProperty('--tx', `${Math.cos(ang) * d}px`);
      s.style.setProperty('--ty', `${Math.sin(ang) * d * 0.7}px`);
      hero.appendChild(s);
      setTimeout(() => s.remove(), 650);
    }
    const ring = document.createElement('span');
    ring.className = 'whip-ring';
    ring.style.left = `${at.x}px`;
    ring.style.top = `${at.y}px`;
    hero.appendChild(ring);
    setTimeout(() => ring.remove(), 500);
  };

  // Nerox 被打到的效果（震動、閃橘光、火花）
  const hitTitle = (at: P) => {
    title.classList.remove('hit');
    void title.offsetWidth;
    title.classList.add('hit');
    burst(at);
  };

  let running = false;
  const crack = () => {
    if (running) return;
    running = true;
    mascot.dataset.busy = '1';
    hero.classList.add('whipping');

    // 眼睛盯著 Nerox
    const mr = mascot.getBoundingClientRect();
    mascot.style.setProperty('--ex', `${(mr.width * 0.012).toFixed(1)}px`);
    mascot.style.setProperty('--ey', `${(mr.width * 0.03).toFixed(1)}px`);

    const T_WIND = 320, T_STRIKE = 150, T_HOLD = 320, T_BACK = 280;
    const total = T_WIND + T_STRIKE + T_HOLD + T_BACK;
    const start = performance.now();
    let hit = false;

    mascot.classList.add('whip-windup');

    const g = geom(); // 甩鞭期間位置不變，只量一次，避免每個畫面都強迫瀏覽器重排
    const frame = (now: number) => {
      const el = now - start;
      const { hand, target, s } = g;
      const up: P = { x: hand.x - 70 * s, y: hand.y - 150 * s };       // 往後上方甩起
      const upCtrl: P = { x: hand.x + 55 * s, y: hand.y - 175 * s };
      const mid: P = lp(hand, target, 0.5);
      const bow: P = { x: mid.x + 110 * s, y: mid.y - 20 * s };        // 甩下去時往外彎

      if (el < T_WIND) {
        const t = easeOut(el / T_WIND);
        draw(hand, lp(hand, upCtrl, t), lp(hand, up, t), s, 1);
      } else if (el < T_WIND + T_STRIKE) {
        if (!mascot.classList.contains('whip-strike')) {
          mascot.classList.remove('whip-windup');
          mascot.classList.add('whip-strike');
        }
        const t = easeIn((el - T_WIND) / T_STRIKE);
        draw(hand, lp(upCtrl, bow, t), lp(up, target, t), s, 1);
      } else if (el < T_WIND + T_STRIKE + T_HOLD) {
        if (!hit) {
          hit = true;
          hitTitle(target);
        }
        const t = (el - T_WIND - T_STRIKE) / T_HOLD;
        const wob = Math.sin(t * Math.PI * 4) * (1 - t) * 18 * s;
        const straight: P = { x: lerp(bow.x, mid.x + 30 * s, t), y: lerp(bow.y, mid.y + 10 * s, t) + wob };
        draw(hand, straight, { x: target.x, y: target.y + wob * 0.3 }, s, 1);
      } else if (el < total) {
        if (mascot.classList.contains('whip-strike')) mascot.classList.remove('whip-strike');
        const t = easeInOut((el - T_WIND - T_STRIKE - T_HOLD) / T_BACK);
        const ctrl: P = { x: mid.x + 30 * s, y: mid.y + 10 * s };
        draw(hand, lp(ctrl, hand, t), lp(target, hand, t), s, 1 - Math.max(0, (t - 0.5) * 2));
      } else {
        svg.style.opacity = '0';
        hero.classList.remove('whipping');
        delete mascot.dataset.busy;
        running = false;
        return;
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  // 偶爾再抽一次：首頁在畫面上、分頁在前景時才抽
  let heroVisible = true;
  new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; }, { threshold: 0.5 }).observe(hero);
  const scheduleRandom = () => {
    setTimeout(() => {
      if (heroVisible && document.visibilityState === 'visible') crack();
      scheduleRandom();
    }, minMs + Math.random() * (maxMs - minMs));
  };

  // 點 Nerox：在點的位置被打一下
  title.style.cursor = 'pointer';
  title.addEventListener('click', (e) => {
    const h = hero.getBoundingClientRect();
    hitTitle({ x: e.clientX - h.left, y: e.clientY - h.top });
  });

  // 進來先抽一次（等起始畫面結束）
  const root = document.documentElement;
  const go = () => { if (!whipOn) return; setTimeout(crack, 700); if (maxMs > 0) scheduleRandom(); };
  if (root.classList.contains('splash')) {
    const mo = new MutationObserver(() => {
      if (!root.classList.contains('splash')) { mo.disconnect(); go(); }
    });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  } else {
    go();
  }
}
