/**
 * MAKAN TRAVEL — интерфейс и анимации.
 * Без движения (prefers-reduced-motion) работают только меню, шапка, аккордеоны и форма; весь контент виден сразу.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import Lenis from 'lenis';
import { initSparkle } from './sparkle';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin);

const root = document.documentElement;
const motion = root.classList.contains('motion');
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));
(window as any).__motionReady = true;

/* ---------- плавный скролл ---------- */
let lenis: Lenis | null = null;
if (motion) {
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
function scrollToHash(hash: string) {
  const el = hash === '#top' ? document.body : document.querySelector<HTMLElement>(hash);
  if (!el) return false;
  if (lenis) lenis.scrollTo(hash === '#top' ? 0 : el, { offset: hash === '#top' ? 0 : -($('[data-header]')?.offsetHeight ?? 0) + 1, duration: 1.4, force: true });
  else el.scrollIntoView({ behavior: 'auto' });
  return true;
}
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a || a.target) return;
  const url = new URL(a.href);
  if (url.pathname !== location.pathname || !url.hash) return;
  if (!document.querySelector(url.hash === '#top' ? 'body' : url.hash)) return;
  e.preventDefault();
  closeMenu();
  scrollToHash(url.hash);
  history.pushState(null, '', url.hash);
});

/* ---------- шапка ---------- */
const header = $('[data-header]');
const pinned = matchMedia('(max-width: 1080px)');
let lastY = 0;
function onScroll(y: number) {
  if (!header) return;
  header.classList.toggle('is-scrolled', y > 40);
  const menuOpen = root.classList.contains('menu-open');
  // на телефоне и планшете шапка всегда закреплена, на компьютере прячется при прокрутке вниз
  header.classList.toggle('is-hidden', !menuOpen && !pinned.matches && y > 400 && y > lastY + 2);
  if (y < lastY - 2) header.classList.remove('is-hidden');
  lastY = y;
}
if (lenis) lenis.on('scroll', ({ scroll }: { scroll: number }) => onScroll(scroll));
else addEventListener('scroll', () => onScroll(scrollY), { passive: true });
onScroll(scrollY);

/* ---------- меню ---------- */
const toggle = $<HTMLButtonElement>('[data-menu-toggle]');
const menu = $('[data-menu]');
function openMenu() {
  if (!menu || !toggle) return;
  menu.hidden = false;
  requestAnimationFrame(() => menu.classList.add('is-open'));
  toggle.setAttribute('aria-expanded', 'true');
  toggle.setAttribute('aria-label', 'Закрыть меню');
  root.classList.add('menu-open');
  lenis?.stop();
  if (motion) gsap.fromTo($$('[data-menu-link]', menu), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.06, duration: 0.8, ease: 'expo.out', delay: 0.25 });
  $<HTMLElement>('[data-menu-link]', menu)?.focus({ preventScroll: true });
}
function closeMenu() {
  if (!menu || !toggle || menu.hidden) return;
  menu.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Открыть меню');
  root.classList.remove('menu-open');
  lenis?.start();
  setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, motion ? 700 : 0);
}
toggle?.addEventListener('click', () => (menu?.hidden ? openMenu() : closeMenu()));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu && !menu.hidden) { closeMenu(); toggle?.focus(); } });

/* ---------- направления: раскрытие при наведении и фокусе ---------- */
const accItems = $$('[data-acc-item]');
const wide = matchMedia('(min-width: 901px)');
accItems.forEach((item) => {
  const open = () => { if (!wide.matches) return; accItems.forEach((i) => i.classList.toggle('is-open', i === item)); };
  item.addEventListener('mouseenter', open);
  item.addEventListener('focusin', open);
});

/* ---------- FAQ: плавное раскрытие ---------- */
$$<HTMLDetailsElement>('.fq__item').forEach((d) => {
  const sum = d.querySelector('summary')!;
  const body = d.querySelector<HTMLElement>('.fq__a')!;
  sum.addEventListener('click', (e) => {
    if (!motion) return;
    e.preventDefault();
    if (d.open) {
      gsap.to(body, { height: 0, duration: 0.5, ease: 'power3.inOut', onComplete: () => { d.open = false; gsap.set(body, { clearProps: 'height' }); ScrollTrigger.refresh(); } });
      d.querySelector('.fq__icon')?.animate([{ transform: 'rotate(45deg)' }, { transform: 'rotate(0deg)' }], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' });
    } else {
      d.open = true;
      gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: 0.6, ease: 'power3.out', onComplete: () => { ScrollTrigger.refresh(); } });
      gsap.fromTo(body.firstElementChild, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, delay: 0.1 });
    }
  });
});

/* ---------- форма заявки ---------- */
const formEl = $<HTMLFormElement>('[data-lead-form]');
formEl?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = formEl;
  const err = $('[data-form-error]', f)!;
  const done = $('[data-form-done]', f)!;
  const name = f.elements.namedItem('name') as HTMLInputElement;
  const phone = f.elements.namedItem('phone') as HTMLInputElement;
  const bad = [name, phone].filter((i) => !i.value.trim() || (i === phone && i.value.replace(/\D/g, '').length < 7));
  [name, phone].forEach((i) => i.setAttribute('aria-invalid', String(bad.includes(i))));
  if (bad.length) {
    err.hidden = false;
    bad[0].focus();
    if (motion) gsap.fromTo(err, { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    return;
  }
  err.hidden = true;
  const data = new FormData(f);
  const lines = [
    'Здравствуйте! Заявка с сайта MAKAN TRAVEL.',
    `Имя: ${data.get('name')}`,
    `Телефон: ${data.get('phone')}`,
    `Направление: ${data.get('direction')}`,
    data.get('when') ? `Когда и сколько человек: ${data.get('when')}` : '',
    data.get('message') ? `Пожелания: ${data.get('message')}` : '',
  ].filter(Boolean);
  const endpoint = f.dataset.endpoint;
  if (endpoint) {
    try {
      const r = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      done.hidden = false;
      f.reset();
      return;
    } catch { /* сервис недоступен: открываем WhatsApp */ }
  }
  if (f.dataset.wa) window.open(`https://wa.me/${f.dataset.wa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  else location.href = `mailto:${f.dataset.email}?subject=${encodeURIComponent('Заявка с сайта MAKAN TRAVEL')}&body=${encodeURIComponent(lines.join('\n'))}`;
});

if (motion) initMotion();

function initMotion() {
  /* ---------- заставка и первый экран ---------- */
  const pre = $('[data-preloader]');
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  if (pre && root.classList.contains('intro')) {
    sessionStorage.setItem('makan-intro', '1');
    const count = $('[data-pre-count]', pre)!;
    const n = { v: 0 };
    intro
      .to('.pre__emblem--fill', { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power2.inOut' }, 0)
      .to(n, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => { count.textContent = String(Math.round(n.v)); } }, 0)
      .to('.pre__word', { autoAlpha: 1, y: 0, duration: 0.8 }, 0.7)
      .to(pre, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, 1.75)
      .add(() => root.classList.remove('intro'));
  }
  heroIn(intro, pre && root.classList.contains('intro') ? 2.15 : 0.1);

  /* ---------- заголовки по строкам ---------- */
  document.fonts.ready.then(() => {
    $$('[data-split]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', autoSplit: true,
        onSplit(self) {
          gsap.set(el, { visibility: 'visible' });
          return gsap.from(self.lines, {
            yPercent: 110, duration: 1.2, stagger: 0.09, ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true, onEnter: () => el.classList.add('is-in') },
          });
        },
      });
    });
    ScrollTrigger.refresh();
  });

  /* ---------- появление блоков ---------- */
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out', overwrite: true }),
  });

  /* ---------- бегущая строка: скорость от скролла ---------- */
  const track = $('[data-marquee-track]');
  if (track) {
    const loop = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    let dir = 1;
    ScrollTrigger.create({
      onUpdate: (st) => {
        const v = st.getVelocity();
        if (Math.abs(v) > 10) dir = v > 0 ? 1 : -1;
        gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(v) / 250, 5)), duration: 0.3, overwrite: true });
        gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.3, overwrite: false });
      },
    });
  }

  /* ---------- шаги: пунктир рисуется, точки загораются ---------- */
  const steps = $('[data-steps]');
  if (steps) {
    const line = $('[data-line]', steps)!;
    gsap.fromTo(line, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: steps, start: 'top 80%', end: 'bottom 55%', scrub: 0.6 } });
    $$('.ap__step', steps).forEach((s, i) => {
      gsap.from(s.children, { y: 30, autoAlpha: 0, duration: 1, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 85%', once: true }, delay: i * 0.05 });
      gsap.from($('.ap__dot', s), { scale: 0, duration: 0.9, ease: 'back.out(3)', scrollTrigger: { trigger: s, start: 'top 85%', once: true } });
    });
  }

  /* ---------- маршрут Умры: линия и точка-путешественник ---------- */
  const route = $('[data-route]');
  if (route) {
    const track = $('[data-route-track]', route)!;
    const path = $<SVGPathElement>('[data-route-path]', route)!;
    const dot = $('[data-route-dot]', route)!;
    const pins = $$('[data-pin]', route);
    const stops = $$('[data-stop]', route);
    const vline = $('[data-vline]', route)!;
    // длина вертикальной линии на телефоне: от первой отметки до последней
    const measure = () => {
      const first = $('.um__pin', stops[0]);
      const last = $('.um__pin', stops[stops.length - 1]);
      if (first && last) vline.style.setProperty('--vh', `${last.getBoundingClientRect().top - first.getBoundingClientRect().top}px`);
    };
    measure();
    addEventListener('resize', measure);
    const light = (p: number) => {
      const n = stops.length - 1;
      stops.forEach((el, i) => el.classList.toggle('is-on', p >= i / n - 0.02));
      pins.forEach((el, i) => el.classList.toggle('is-on', p >= i / n - 0.02));
    };
    gsap.set(track, { '--p': 0 });
    light(0);
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: route, start: 'top 72%', end: () => (innerWidth <= 760 ? 'bottom 45%' : 'bottom 65%'), scrub: 0.8, invalidateOnRefresh: true,
        onRefresh: measure,
      },
      onUpdate: () => light(Number(gsap.getProperty(track, '--p'))),
    });
    tl.to(track, { '--p': 1, ease: 'none', duration: 1 }, 0)
      .from(path, { drawSVG: '0%', ease: 'none', duration: 1 }, 0)
      .to(dot, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, ease: 'none', duration: 1 }, 0);
    gsap.from(stops, { y: 24, autoAlpha: 0, stagger: 0.12, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: route, start: 'top 75%', once: true } });
  }

  /* ---------- параллакс ---------- */
  $$('[data-parallax]').forEach((el) => {
    const amt = Number(el.dataset.parallax) || 8;
    gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('[data-parallax-bg]').forEach((el) => {
    gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- значки доверия: кольца рисуются ---------- */
  gsap.from('[data-ring]', { drawSVG: '0%', duration: 1.6, stagger: 0.15, ease: 'power2.inOut', scrollTrigger: { trigger: '.tr__badges', start: 'top 85%', once: true } });

  /* ---------- Выбор MAKAN: рамки-арки и шторка фото ---------- */
  $$('[data-sel]').forEach((item, i) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 85%', once: true }, delay: i * 0.12 });
    tl.from($('[data-frame]', item), { clipPath: 'inset(0 0 100% 0)', duration: 1.6, ease: 'power2.inOut' }, 0)
      .from($('[data-clip]', item), { clipPath: 'inset(100% 0 0 0 round 999px 999px 6px 6px)', duration: 1.4, ease: 'expo.inOut' }, 0.15)
      .from($('[data-clip] img', item), { scale: 1.3, duration: 1.8, ease: 'expo.out' }, 0.15)
      .from($('.sel__meta', item)!.children, { y: 20, autoAlpha: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out' }, 0.7);
  });

  /* ---------- направления: карточки поднимаются ---------- */
  gsap.from('.dir__item', { y: 80, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.dir__list', start: 'top 85%', once: true } });

  /* ---------- большое слово в подвале ---------- */
  const fw = $('[data-footer-word]');
  if (fw) gsap.from(fw, { yPercent: 35, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: fw, start: 'top bottom', end: 'bottom bottom', scrub: true } });

  /* ---------- золотой шлейф за курсором ---------- */
  if (fine) initSparkle();

  /* ---------- магнитные кнопки ---------- */
  if (fine) {
    $$('[data-magnetic]').forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
      const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.25);
        y((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  }
}

function heroIn(tl: gsap.core.Timeline, at: number) {
  const hero = $('[data-hero]');
  if (!hero) return;
  const words = $$('[data-hero-word]', hero);
  const split = words.map((w) => SplitText.create(w, { type: 'chars', mask: 'chars' }));
  gsap.set([...words, '[data-hero-arch]', '[data-hero-card]', '[data-hero-fade]'], { visibility: 'visible' });
  tl.from('[data-hero-arch]', { clipPath: 'inset(100% 0 0 0 round 999px 999px 0 0)', duration: 1.6, ease: 'expo.inOut' }, at)
    .from('[data-hero-arch] .is-active', { scale: 1.35, duration: 2.4, ease: 'expo.out' }, at + 0.2)
    .from(split[0].chars, { yPercent: 110, duration: 1.3, stagger: 0.035 }, at + 0.35)
    .from(split[1]?.chars ?? [], { yPercent: 110, duration: 1.3, stagger: 0.035 }, at + 0.55)
    .from('[data-hero-card]', { y: 60, autoAlpha: 0, scale: 0.92, duration: 1.2, stagger: 0.12 }, at + 0.9)
    .from('[data-hero-fade]', { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1 }, at + 1.1)
    .from('.hero__scroll', { scale: 0, rotate: -90, duration: 1.2 }, at + 1.3)
    .from('.hdr__bar > *', { y: -20, autoAlpha: 0, duration: 0.9, stagger: 0.06 }, at + 0.8);

  // смена фото в арке
  const imgs = $$('.hero__arch-img', hero);
  let cur = 0;
  if (imgs.length > 1) {
    setInterval(() => {
      if (document.hidden) return;
      imgs[cur].classList.remove('is-active');
      cur = (cur + 1) % imgs.length;
      imgs[cur].classList.add('is-active');
    }, 5000);
  }

  // параллакс карточек за курсором
  if (fine) {
    const cards = $$('[data-depth]', hero).map((el) => ({ d: Number(el.dataset.depth), x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3' }) }));
    const arch = { x: gsap.quickTo('[data-hero-arch]', 'x', { duration: 1.6, ease: 'power3' }) };
    hero.addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      cards.forEach((c) => { c.x(nx * 40 * c.d); c.y(ny * 30 * c.d); });
      arch.x(nx * -12);
    });
  }

  // уход первого экрана при скролле: слова разъезжаются
  if (innerWidth > 760) {
    const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('.hero__giant--top', { xPercent: -12, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__giant--bottom', { xPercent: 10, ease: 'none', scrollTrigger: st });
    gsap.to('[data-hero-arch]', { yPercent: 10, scale: 0.94, ease: 'none', scrollTrigger: st });
  }
}
