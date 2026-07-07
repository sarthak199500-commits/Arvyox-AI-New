import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { splitWords, splitLines } from './text.js';
import { initTilt } from '../ui/tilt.js';

gsap.registerPlugin(ScrollTrigger);

const EASE = 'expo.out';
let lenis;

export function initScroll() {
  // ————— smooth scroll —————
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1.05 });
  document.documentElement.classList.add('lenis');
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // anchor links through Lenis
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    });
  });

  // ————— act theme flips (light studio <-> ink dusk) —————
  // Geometry-based rather than trigger-based: live rects stay correct under
  // pin spacers, font swaps, and resizes without needing refresh bookkeeping.
  const themed = [...document.querySelectorAll('[data-theme]')];
  const updateAct = () => {
    const line = window.innerHeight * 0.55;
    let theme = 'light';
    for (const sec of themed) {
      const r = sec.getBoundingClientRect();
      if (r.top <= line && r.bottom >= line) {
        theme = sec.dataset.theme;
        break;
      }
    }
    if (document.body.dataset.act !== theme) setAct(theme);
  };
  lenis.on('scroll', updateAct);
  window.addEventListener('resize', updateAct);
  updateAct();

  // ————— nav hide/show by scroll direction —————
  const nav = document.getElementById('nav');
  ScrollTrigger.create({
    start: 'top top',
    end: 'max',
    onUpdate(self) {
      nav.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 160);
    },
  });

  // ————— generic split reveals (outside hero; hero plays in intro) —————
  document.querySelectorAll('.split').forEach((el) => {
    if (el.closest('.hero')) return;
    const words = splitWords(el);
    gsap.to(words, {
      y: 0,
      duration: 0.9,
      ease: EASE,
      stagger: 0.035,
      scrollTrigger: { trigger: el, start: 'top 82%' },
    });
  });

  document.querySelectorAll('.split-lines').forEach((el) => {
    const lines = splitLines(el);
    gsap.to(lines, {
      y: 0,
      duration: 1.1,
      ease: EASE,
      stagger: 0.12,
      scrollTrigger: { trigger: el, start: 'top 78%' },
    });
  });

  // ————— cards / rows / stats fade-ups —————
  batchRise('.caps__grid .card', 0.08);
  batchRise('.index__row', 0.07);
  batchRise('.process__step', 0.12);
  batchRise('.stat', 0.08);

  // ————— pinned problem story —————
  initStory();

  // ————— process rail draw + step lighting —————
  const rail = document.getElementById('processBar');
  const steps = [...document.querySelectorAll('.process__step')];
  if (rail) {
    ScrollTrigger.create({
      trigger: '.process__timeline',
      start: 'top 70%',
      end: 'bottom 45%',
      scrub: 0.6,
      onUpdate(self) {
        rail.style.width = `${self.progress * 100}%`;
        steps.forEach((s, i) => s.classList.toggle('is-lit', self.progress > i / steps.length + 0.05));
      },
    });
  }

  // ————— stat counters —————
  document.querySelectorAll('.stat__num').forEach((el) => {
    const target = parseInt(el.dataset.count, 10);
    const prefix = el.dataset.prefix ? '<' : '';
    const obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: 'expo.out',
          onUpdate: () => { el.textContent = prefix + Math.round(obj.v); },
        }),
    });
  });

  // ————— footer wordmark drift —————
  gsap.fromTo('.footer__wordmark', { yPercent: 26 }, {
    yPercent: 0,
    ease: 'none',
    scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'top 40%', scrub: true },
  });

  initTilt();

  // pins above shift everything below them — recompute all trigger positions
  ScrollTrigger.refresh();
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (window.__ARVYOX_DEBUG__) window.__ST = ScrollTrigger;
}

function setAct(theme) {
  if (window.__ARVYOX_DEBUG__) console.log('[act]', theme, Math.round(window.scrollY));
  document.body.dataset.act = theme;
}

function batchRise(sel, stagger) {
  const els = [...document.querySelectorAll(sel)];
  if (!els.length) return;
  gsap.set(els, { y: 44, autoAlpha: 0 });
  ScrollTrigger.batch(els, {
    start: 'top 86%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1, ease: EASE, stagger }),
  });
}

/** Pinned 3-beat missed-call story. */
function initStory() {
  const beats = [...document.querySelectorAll('.story__beat')];
  const bar = document.getElementById('storyBar');
  const diagram = document.querySelector('.story__diagram');
  if (!beats.length) return;

  gsap.set(diagram, { autoAlpha: 0, y: 30 });
  let active = 0;
  let diagramShown = false;

  // CSS sticky does the pinning; this trigger only maps scroll to beats,
  // so no pin spacer ever shifts the positions of triggers below.
  ScrollTrigger.create({
    trigger: '.story',
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate(self) {
      const p = self.progress;
      if (bar) bar.style.width = `${p * 100}%`;
      const idx = Math.min(beats.length - 1, Math.floor(p * 3.15));
      if (idx !== active) {
        const prev = beats[active];
        prev.classList.remove('is-active');
        gsap.to(prev, { autoAlpha: 0, y: -18, duration: 0.3, ease: 'power2.in', overwrite: true });
        gsap.fromTo(
          beats[idx],
          { autoAlpha: 0, y: 26 },
          { autoAlpha: 1, y: 0, duration: 0.55, ease: EASE, delay: 0.18, overwrite: true }
        );
        beats[idx].classList.add('is-active');
        active = idx;
      }
      if (p > 0.72 && !diagramShown) {
        diagramShown = true;
        gsap.to(diagram, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE });
      }
    },
  });
}

/** Hero entrance, played once the preloader curtain lifts. */
export function playIntro() {
  const eyebrow = splitWords(document.querySelector('.hero__eyebrow'));
  const title = splitWords(document.querySelector('.hero__title'));
  const sub = splitWords(document.querySelector('.hero__sub'));

  gsap.timeline({ defaults: { ease: EASE } })
    .fromTo('.hero__glass', { scale: 0.86, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.4 }, 0)
    .fromTo('.hero__word', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 }, 0.1)
    .to(eyebrow, { y: 0, duration: 0.8, stagger: 0.02 }, 0.25)
    .to(title, { y: 0, duration: 1.05, stagger: 0.05 }, 0.35)
    .to(sub, { y: 0, duration: 0.8, stagger: 0.012 }, 0.6)
    .fromTo('.hero__ctas .btn', { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1 }, 0.85)
    .fromTo('.hero__meta, .ticker', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 1.05)
    .fromTo('#nav', { y: -26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9 }, 0.9);
}

export { lenis };
