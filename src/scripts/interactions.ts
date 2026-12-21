/**
 * Nerox 互動效果
 * - 吉祥物眼睛跟著滑鼠（手機上會自己東張西望）、隨機眨眼、點一下會跳
 * - 背景網格跟著滑鼠亮起來、軌道視差
 * - 作品卡片 3D 傾斜 + 反光
 * - 標題解碼動畫、捲動進度條、選單標示目前區塊、按鈕磁吸
 * 設定「減少動態效果」時只保留進度條和選單標示。
 */
import { reduceMotion as reduce, fx } from './env';

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches && fx.cursorEffects !== false;
const root = document.documentElement;

/* ---------- 捲動進度條 ---------- */
const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.appendChild(progress);
let spotEl: HTMLElement | null = null; // 背景光（滑鼠特效開啟時才有）
let scrollMax = 0;
const measure = () => { scrollMax = document.documentElement.scrollHeight - innerHeight; };
const updateProgress = () => {
  progress.style.transform = `scaleX(${scrollMax > 0 ? Math.min(1, scrollY / scrollMax) : 0})`;
  spotEl?.style.setProperty('--sy', `${scrollY}px`);
};

/* ---------- 選單標示目前區塊 ---------- */
const navLinks = new Map<string, HTMLAnchorElement>();
document.querySelectorAll<HTMLAnchorElement>('.nav-links a').forEach((a) => {
  const id = a.getAttribute('href')?.split('#')[1];
  if (id) navLinks.set(id, a);
});
const sections = [...navLinks.keys()].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
// 先記下各區塊的位置，捲動時只做比較，不再反覆量版面
let sectionTops: { id: string; top: number }[] = [];
const measureSections = () => {
  sectionTops = sections.map((s) => ({ id: s.id, top: s.getBoundingClientRect().top + scrollY }));
};
let currentId = '';
const setActive = () => {
  const y = scrollY + innerHeight * 0.35;
  let current = sectionTops[0]?.id ?? '';
  for (const s of sectionTops) if (s.top <= y) current = s.id;
  // 捲到最底時，最後一個區塊（Contact）就算是目前區塊
  if (scrollMax > 0 && scrollY >= scrollMax - 4 && sectionTops.length) current = sectionTops[sectionTops.length - 1].id;
  if (current === currentId) return;
  currentId = current;
  navLinks.forEach((a, id) => (id === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
};

// 捲動時每個畫面最多更新一次
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { ticking = false; updateProgress(); setActive(); });
}, { passive: true });
const remeasure = () => { measure(); measureSections(); updateProgress(); setActive(); };
addEventListener('resize', remeasure);
addEventListener('load', remeasure);
new ResizeObserver(remeasure).observe(document.body);
remeasure();

// 減少動態效果時吉祥物不會跳，就不要讓鍵盤選到它
if (reduce) {
  document.querySelectorAll<HTMLElement>('[data-mascot][role="button"]').forEach((m) => {
    m.removeAttribute('role');
    m.removeAttribute('tabindex');
    m.setAttribute('aria-hidden', 'true');
  });
}

if (!reduce) {
  /* ---------- 吉祥物 ---------- */
  const mascots = [...document.querySelectorAll<HTMLElement>('[data-mascot]')];
  let lastMove = 0;

  const look = (m: HTMLElement, px: number, py: number) => {
    if (m.dataset.busy) return; // 正在甩鞭子時不要亂看
    const r = m.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height * 0.38;
    const dx = px - cx, dy = py - cy;
    const dist = Math.hypot(dx, dy) || 1;
    const reach = Math.min(1, dist / 260);
    m.style.setProperty('--ex', `${((dx / dist) * reach * 0.035 * r.width).toFixed(1)}px`);
    m.style.setProperty('--ey', `${((dy / dist) * reach * 0.03 * r.width).toFixed(1)}px`);
  };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    lastMove = performance.now();
    mascots.forEach((m) => look(m, e.clientX, e.clientY));
  }, { passive: true });

  // 沒在動滑鼠（或是手機）時自己東張西望
  setInterval(() => {
    if (performance.now() - lastMove < 2500) return;
    mascots.forEach((m) => {
      const r = m.getBoundingClientRect();
      const ang = Math.random() * Math.PI * 2;
      const far = Math.random() < 0.3 ? 0 : 400;
      look(m, r.left + r.width / 2 + Math.cos(ang) * far, r.top + r.height * 0.38 + Math.sin(ang) * far * 0.6);
    });
  }, 2200);

  // 隨機眨眼
  const blink = (m: HTMLElement) => {
    m.classList.add('blink');
    setTimeout(() => m.classList.remove('blink'), 160);
    setTimeout(() => blink(m), 2500 + Math.random() * 3500);
  };
  mascots.forEach((m) => setTimeout(() => blink(m), 1200 + Math.random() * 2000));

  // 點一下會跳，還會冒出小火花
  mascots.forEach((m) => {
    m.style.cursor = 'pointer';
    m.addEventListener('click', () => {
      m.classList.remove('boing');
      void m.offsetWidth;
      m.classList.add('boing');
      for (let i = 0; i < 6; i++) {
        const s = document.createElement('span');
        s.className = 'spark';
        const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const d = 60 + Math.random() * 50;
        s.style.setProperty('--tx', `${Math.cos(ang) * d}px`);
        s.style.setProperty('--ty', `${Math.sin(ang) * d}px`);
        m.appendChild(s);
        setTimeout(() => s.remove(), 700);
      }
    });
    m.addEventListener('animationend', (e) => { if (e.animationName === 'boing') m.classList.remove('boing'); });
    // 鍵盤：Enter 或空白鍵也能讓它跳
    m.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); m.click(); }
    });
  });

  /* ---------- 標題解碼動畫 ---------- */
  const glyphs = '!<>-_\\/[]{}=+*^?#01';
  const scramble = (el: HTMLElement) => {
    const final = el.dataset.text ?? el.textContent ?? '';
    el.dataset.text = final;
    const start = performance.now();
    const dur = 650;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const keep = Math.floor(final.length * p);
      el.textContent = final.slice(0, keep) + [...final.slice(keep)].map((c) => (c === ' ' ? ' ' : glyphs[(Math.random() * glyphs.length) | 0])).join('');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const scrambleIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { scramble(en.target as HTMLElement); scrambleIO.unobserve(en.target); }
    });
  }, { threshold: 0.6 });
  document.querySelectorAll<HTMLElement>('.eyebrow').forEach((el) => scrambleIO.observe(el));

  if (finePointer) {
    /* ---------- 背景光跟著滑鼠 ---------- */
    const spot = document.createElement('div');
    spot.className = 'grid-spot';
    spot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(spot);
    spotEl = spot;
    updateProgress();
    let raf = 0, mx = 0, my = 0;
    addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        root.style.setProperty('--mx', `${mx}px`);
        root.style.setProperty('--my', `${my}px`);
        spot.classList.add('on');
        // 軌道視差
        const nx = mx / innerWidth - 0.5, ny = my / innerHeight - 0.5;
        root.style.setProperty('--px', nx.toFixed(3));
        root.style.setProperty('--py', ny.toFixed(3));
      });
    }, { passive: true });
    document.addEventListener('pointerleave', () => spot.classList.remove('on'));

    /* ---------- 作品卡片 3D 傾斜 ---------- */
    document.querySelectorAll<HTMLElement>('.project').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--rx', `${((0.5 - y) * 8).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((x - 0.5) * 10).toFixed(2)}deg`);
        card.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
        card.classList.add('tilt');
      });
      card.addEventListener('pointerleave', () => {
        card.classList.remove('tilt');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    });

    /* ---------- 按鈕磁吸 ---------- */
    document.querySelectorAll<HTMLElement>('.btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        btn.style.transform = `translate(${(x * 0.18).toFixed(1)}px, ${(y * 0.3).toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }
}

// 頁尾：捲到底時吉祥物從上緣探頭
{
  const footer = document.querySelector<HTMLElement>('[data-footer]');
  if (footer && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) footer.classList.toggle('peek', e.isIntersecting);
    }, { threshold: 0.35 });
    io.observe(footer);
  } else footer?.classList.add('peek');
}

// 頁尾吉祥物：點一下隨機說一句個人思想錄（每篇的最後一段，不重複上一句），6 秒後收起
{
  const peek = document.querySelector<HTMLElement>('[data-peek]');
  const btn = peek?.querySelector<HTMLButtonElement>('[data-peek-btn]');
  const quotes = peek ? [...peek.querySelectorAll<HTMLElement>('.peek-quote')] : [];
  if (peek && btn && quotes.length) {
    let last = -1;
    let timer = 0;
    const hide = () => peek.classList.remove('talking');
    btn.addEventListener('click', () => {
      let i = Math.floor(Math.random() * quotes.length);
      if (quotes.length > 1 && i === last) i = (i + 1 + Math.floor(Math.random() * (quotes.length - 1))) % quotes.length;
      last = i;
      quotes.forEach((q, k) => (q.hidden = k !== i));
      peek.classList.remove('talking');
      void peek.offsetWidth; // 重新觸發跳一下的動畫
      peek.classList.add('talking');
      clearTimeout(timer);
      timer = window.setTimeout(hide, 6000);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  }
}
