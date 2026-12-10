/**
 * Анимации MAKAN TRAVEL: Lenis (плавный скролл) + GSAP ScrollTrigger / SplitText / DrawSVG.
 *
 * Разметка управляет анимациями через data-атрибуты:
 *   data-split="lines|chars"  — построчное/побуквенное появление заголовка
 *   data-reveal[="fade"]      — мягкое появление снизу
 *   data-clip[="arch|circle"] — раскрытие изображения маской
 *   data-parallax="0.2"       — параллакс блока (доля высоты)
 *   data-parallax-img         — параллакс картинки внутри рамки
 *   data-hscroll              — горизонтальная прокрутка секции (десктоп)
 *   data-stack-card           — «стопка» карточек
 *   data-marquee              — бегущая строка, реагирующая на скорость скролла
 *   data-magnetic             — «магнитные» кнопки (только мышь)
 *   data-cursor="Текст"       — подпись кастомного курсора над элементом
 *
 * При prefers-reduced-motion всё показывается сразу, без анимаций.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import Lenis from 'lenis';

declare global {
  interface Window {
    __motionReady?: boolean;
    __lenis?: Lenis;
  }
}

const root = document.documentElement;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const qsa = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) =>
  Array.from(el.querySelectorAll<T>(s)) as T[];

export function initMotion() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initHeader();
  initMenu();
  initMobileBar();

  if (reduce || !root.classList.contains('motion')) {
    window.__motionReady = true;
    root.classList.remove('intro');
    return;
  }

  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
  window.__motionReady = true;

  const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -70 }, autoRaf: false });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  const start = () => {
    const introDone = playIntro(lenis);
    introDone.then(() => {
      initSplits();
      initReveals();
    });
    initClips();
    initParallax();
    initHorizontal();
    initStack();
    initSteps();
    initMarquee();
    initPhones();
    if (finePointer) {
      initMagnetic();
      initCursor();
    }
  };

  // Ждём шрифты, чтобы SplitText корректно разбил строки
  (document.fonts?.ready ?? Promise.resolve()).then(start);
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---------------- Прелоадер ---------------- */
function playIntro(lenis: Lenis): Promise<void> {
  const pre = document.querySelector<HTMLElement>('.preloader');
  if (!root.classList.contains('intro') || !pre) {
    root.classList.remove('intro');
    return Promise.resolve();
  }
  lenis.stop();
  window.scrollTo(0, 0);
  const path = pre.querySelector('.preloader__emblem path');
  const word = pre.querySelector('.preloader__word');
  const bar = pre.querySelector('.preloader__progress span');

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      onComplete: () => {
        root.classList.remove('intro');
        try {
          sessionStorage.setItem('makan-intro', '1');
        } catch {}
        lenis.start();
        resolve();
      },
    });
    tl.fromTo(path, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.5 })
      .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.9, ease: 'power2.inOut' }, 0)
      .to(path, { fill: 'currentColor', strokeWidth: 0, duration: 0.6 }, 1.2)
      .fromTo(word, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 1.35)
      .to(pre.querySelector('.preloader__inner'), { y: -30, opacity: 0, duration: 0.5, ease: 'power2.in' }, 2.1)
      .to(pre, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 2.3)
      // небольшая «перекрышка», чтобы hero начинал появляться, пока занавес уходит
      .add(() => resolve(), 2.75);
  });
}

/* ---------------- Текст ---------------- */
function initSplits() {
  qsa('[data-split]').forEach((el) => {
    const mode = el.dataset.split;
    const delay = parseFloat(el.dataset.splitDelay || '0');
    const inHero = !!el.closest('[data-hero]');
    gsap.set(el, { visibility: 'visible' });

    SplitText.create(el, {
      type: mode === 'chars' ? 'lines,words,chars' : 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit(self) {
        const targets = mode === 'chars' ? self.chars : self.lines;
        return gsap.from(targets, {
          yPercent: 115,
          rotate: mode === 'chars' ? 4 : 0,
          duration: mode === 'chars' ? 1.1 : 1.2,
          ease: 'expo.out',
          stagger: mode === 'chars' ? 0.025 : 0.1,
          delay,
          scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 88%', once: true },
        });
      },
    });
  });
}

function initReveals() {
  const els = qsa('[data-reveal]');
  const hero = els.filter((e) => e.closest('[data-hero]'));
  gsap.to(hero, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.5 });

  ScrollTrigger.batch(
    els.filter((e) => !e.closest('[data-hero]')),
    {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09, overwrite: true }),
    },
  );
}

/* ---------------- Изображения ---------------- */
function initClips() {
  qsa('[data-clip]').forEach((el) => {
    const kind = el.dataset.clip;
    const r = getComputedStyle(el).borderRadius.split(' ')[0] || '0px';
    const rb = getComputedStyle(el).borderBottomLeftRadius || r;
    let from: string, to: string;
    if (kind === 'arch') {
      from = `inset(100% 0% 0% 0% round 999px 999px ${rb} ${rb})`;
      to = `inset(0% 0% 0% 0% round 999px 999px ${rb} ${rb})`;
    } else if (kind === 'circle') {
      from = 'circle(0% at 50% 50%)';
      to = 'circle(71% at 50% 50%)';
    } else {
      from = `inset(12% 12% 12% 12% round ${r})`;
      to = `inset(0% 0% 0% 0% round ${r})`;
    }
    const img = el.querySelector('img');
    const inHero = !!el.closest('[data-hero]');
    const tl = gsap.timeline({
      delay: inHero ? 0.35 + (kind === 'circle' ? 0.5 : 0) : 0,
      scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 85%', once: true },
      onComplete: () => gsap.set(el, { clipPath: 'none' }),
    });
    tl.fromTo(el, { clipPath: from }, { clipPath: to, duration: 1.6, ease: 'expo.inOut' });
    if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 2, ease: 'expo.out' }, 0.1);
    // если hero ждёт прелоадер — ставим анимацию на паузу до его окончания
    if (inHero && root.classList.contains('intro')) {
      tl.pause();
      const wait = () => (root.classList.contains('intro') ? requestAnimationFrame(wait) : tl.play());
      wait();
    }
  });
}

function initParallax() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    qsa('[data-parallax]').forEach((el) => {
      const k = parseFloat(el.dataset.parallax || '0.15');
      gsap.to(el, {
        yPercent: -k * 100,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  });
  qsa('img[data-parallax-img]').forEach((img) => {
    const frame = img.closest('.media') || img.parentElement!;
    // картинка выше рамки на ~16%: двигаем от -13% до 0, чтобы не было пустых полос
    gsap.fromTo(
      img,
      { yPercent: -13 },
      {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

/* ---------------- Горизонтальная секция направлений ---------------- */
function initHorizontal() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    qsa('[data-hscroll]').forEach((section) => {
      const track = section.querySelector<HTMLElement>('[data-hscroll-track]')!;
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      qsa('img[data-hscroll-img]', section).forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: 6 },
          {
            xPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.dir'),
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          },
        );
      });
    });
  });
}

/* ---------------- Стопка карточек ---------------- */
function initStack() {
  const cards = qsa('[data-stack-card]');
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next) return;
    const inner = card.querySelector('.offer__inner');
    gsap.fromTo(inner, { scale: 1, filter: 'brightness(1)' }, {
      scale: 0.92,
      filter: 'brightness(0.8)',
      ease: 'none',
      scrollTrigger: {
        trigger: next,
        start: 'top bottom',
        end: () => `top ${card.getBoundingClientRect().top > 0 ? parseFloat(getComputedStyle(card).top) : 80}px`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  });
}

function initSteps() {
  qsa('[data-steps]').forEach((list) => {
    const line = list.querySelector('[data-steps-line]');
    if (!line) return;
    gsap.to(line, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { trigger: list, start: 'top 80%', end: 'bottom 60%', scrub: true },
    });
  });
}

/* ---------------- Бегущая строка ---------------- */
function initMarquee() {
  qsa('[data-marquee]').forEach((m) => {
    const track = m.querySelector('.marquee__track');
    const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    let dir = 1;
    ScrollTrigger.create({
      trigger: m,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const v = self.getVelocity();
        if (v !== 0) dir = v > 0 ? 1 : -1;
        const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(v) / 400);
        gsap.to(loop, { timeScale: dir * boost, duration: 0.2, overwrite: true });
        gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.2, ease: 'power2.out' });
      },
    });
  });
}

/* ---------------- Телефоны ---------------- */
function initPhones() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 961px)', () => {
    const wrap = document.querySelector('[data-phones]');
    if (!wrap) return;
    qsa('[data-phone]', wrap).forEach((p, i) => {
      gsap.fromTo(
        p,
        { y: 160 + (i % 2) * 80, rotateX: 22, opacity: 0.2 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: wrap, start: 'top 95%', end: 'center 60%', scrub: 1 },
        },
      );
    });
  });
}

/* ---------------- Микро-взаимодействия ---------------- */
function initMagnetic() {
  qsa('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const s = el.classList.contains('footer__big') ? 0.08 : 0.28;
      xTo((e.clientX - r.left - r.width / 2) * s);
      yTo((e.clientY - r.top - r.height / 2) * s);
    });
    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}

function initCursor() {
  const c = document.querySelector<HTMLElement>('.cursor');
  if (!c) return;
  const label = c.querySelector<HTMLElement>('.cursor__label')!;
  root.classList.add('has-cursor');
  const xTo = gsap.quickTo(c, 'x', { duration: 0.45, ease: 'power3' });
  const yTo = gsap.quickTo(c, 'y', { duration: 0.45, ease: 'power3' });
  window.addEventListener('pointermove', (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
    c.classList.add('is-on');
  });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
  document.addEventListener('pointerover', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button, label, summary');
    c.classList.toggle('is-link', !!t && !t.dataset.cursor);
    c.classList.toggle('is-label', !!t?.dataset.cursor);
    if (t?.dataset.cursor) label.textContent = t.dataset.cursor;
  });
}

/* ---------------- Шапка, меню, мобильная панель (работают и без анимаций) ---------------- */
function initHeader() {
  const h = document.querySelector<HTMLElement>('[data-header]');
  if (!h) return;
  let last = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    h.classList.toggle('is-scrolled', y > 40);
    const goingDown = y > last && y > 420;
    if (!root.classList.contains('menu-open')) h.classList.toggle('is-hidden', goingDown);
    last = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMenu() {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!btn || !menu) return;
  const set = (open: boolean) => {
    root.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    if (open) {
      window.__lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      window.__lenis?.start();
      document.body.style.overflow = '';
    }
  };
  btn.addEventListener('click', () => set(!root.classList.contains('menu-open')));
  qsa('[data-menu-link]', menu).forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('menu-open')) {
      set(false);
      btn.focus();
    }
  });
}

function initMobileBar() {
  const bar = document.querySelector<HTMLElement>('[data-mbar]');
  if (!bar) return;
  const footer = document.querySelector('footer');
  let footerVisible = false;
  if (footer && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      footerVisible = e.isIntersecting;
      update();
    }).observe(footer);
  }
  const update = () => bar.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.5 && !footerVisible);
  window.addEventListener('scroll', update, { passive: true });
  update();
}
