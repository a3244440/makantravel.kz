/**
 * Золотой шлейф за курсором: мягкое свечение догоняет мышь, за ним остаются искры, которые мерцают и осыпаются.
 * Только для мыши и только при включённом движении. Один canvas поверх страницы, кадры рисуются, пока есть что рисовать.
 */
type P = { x: number; y: number; vx: number; vy: number; born: number; life: number; size: number; rot: number; vr: number; star: boolean; color: string; phase: number; glow: boolean };

// на тёмных секциях — светлое золото и искры цвета слоновой кости, на светлых — насыщенное золото
const ON_DARK = ['#f6e7c1', '#e9d6a8', '#d9c49b', '#fff6e0', '#c2a36b'];
const ON_LIGHT = ['#a8874f', '#c2a36b', '#8f6f3c', '#b8955a', '#d2b47a'];
const DARK_SEL = '.hero, .dark, .tr, .mq, .ft, .menu, .dir__card, .um__route, .pre';
const MAX = 160;

export function initSparkle() {
  const cv = document.createElement('canvas');
  cv.className = 'sparkle';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d')!;
  let dpr = 1;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr;
    cv.height = innerHeight * dpr;
  };
  resize();
  addEventListener('resize', resize);

  const parts: P[] = [];
  const mouse = { x: -100, y: -100, seen: false };
  const glow = { x: -100, y: -100, a: 0 };
  let last = { x: 0, y: 0 };
  let carry = 0;
  let raf = 0;
  let idleSince = performance.now();
  let dark = true;
  let lastCheck = 0;

  const spawn = (x: number, y: number, speed: number) => {
    if (parts.length >= MAX) parts.shift();
    const ang = Math.random() * Math.PI * 2;
    const v = 0.15 + Math.random() * 0.5 + Math.min(speed, 40) * 0.01;
    parts.push({
      x: x + (Math.random() - 0.5) * 8,
      y: y + (Math.random() - 0.5) * 8,
      vx: Math.cos(ang) * v,
      vy: Math.sin(ang) * v - 0.15,
      born: performance.now(),
      life: 900 + Math.random() * 800,
      size: 1.6 + Math.random() * 3.4,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.08,
      star: Math.random() < 0.45,
      color: (dark ? ON_DARK : ON_LIGHT)[(Math.random() * 5) | 0],
      phase: Math.random() * 6.28,
      glow: dark,
    });
  };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (!mouse.seen) { last = { x: e.clientX, y: e.clientY }; glow.x = e.clientX; glow.y = e.clientY; mouse.seen = true; }
    mouse.x = e.clientX; mouse.y = e.clientY;
    const now = performance.now();
    if (now - lastCheck > 120) {
      lastCheck = now;
      const el = document.elementFromPoint(mouse.x, mouse.y);
      dark = !!el?.closest(DARK_SEL);
    }
    const dx = mouse.x - last.x, dy = mouse.y - last.y;
    const dist = Math.hypot(dx, dy);
    carry += dist;
    // одна искра на ~9px пути, вдоль линии движения
    const step = 7;
    while (carry >= step) {
      carry -= step;
      const t = 1 - carry / Math.max(dist, 1);
      spawn(last.x + dx * t, last.y + dy * t, dist);
    }
    last = { x: mouse.x, y: mouse.y };
    idleSince = performance.now();
    if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });
  document.addEventListener('pointerleave', () => { mouse.seen = false; });
  // клик — маленький всплеск
  addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    for (let i = 0; i < 14; i++) spawn(e.clientX, e.clientY, 30);
    if (!raf) raf = requestAnimationFrame(frame);
  });

  function star(x: number, y: number, r: number, rot: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r * 0.18, -r * 0.18, r, 0);
    ctx.quadraticCurveTo(r * 0.18, r * 0.18, 0, r);
    ctx.quadraticCurveTo(-r * 0.18, r * 0.18, -r, 0);
    ctx.quadraticCurveTo(-r * 0.18, -r * 0.18, 0, -r);
    ctx.fill();
    ctx.restore();
  }

  function frame(now: number) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    // мягкое свечение, догоняющее курсор
    const active = mouse.seen && now - idleSince < 1200;
    glow.a += ((active ? 1 : 0) - glow.a) * 0.08;
    glow.x += (mouse.x - glow.x) * 0.16;
    glow.y += (mouse.y - glow.y) * 0.16;
    if (glow.a > 0.01) {
      const g = ctx.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, 46);
      g.addColorStop(0, `rgba(240, 222, 178, ${(dark ? 0.38 : 0.45) * glow.a})`);
      g.addColorStop(0.4, `rgba(194, 163, 107, ${(dark ? 0.16 : 0.2) * glow.a})`);
      g.addColorStop(1, 'rgba(194, 163, 107, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(glow.x, glow.y, 46, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      const t = (now - p.born) / p.life;
      if (t >= 1) { parts.splice(i, 1); continue; }
      p.vy += 0.012; // искры медленно осыпаются
      p.vx *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      const twinkle = 0.55 + 0.45 * Math.sin(t * 18 + p.phase);
      // на тёмном фоне искры складываются со светом и сияют, на светлом — ложатся золотом
      ctx.globalCompositeOperation = p.glow ? 'lighter' : 'source-over';
      ctx.globalAlpha = Math.min(1, (1 - t) * twinkle * (p.glow ? 1.15 : 0.95));
      ctx.fillStyle = p.color;
      const r = p.size * (1 - t * 0.5);
      if (p.star) {
        // ореол вокруг звёздочки
        ctx.globalAlpha *= 0.35;
        ctx.beginPath(); ctx.arc(p.x, p.y, r * 1.6, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha /= 0.35;
        star(p.x, p.y, r * 2.4, p.rot);
      }
      else { ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.7, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';

    raf = parts.length || glow.a > 0.01 ? requestAnimationFrame(frame) : 0;
  }
}
