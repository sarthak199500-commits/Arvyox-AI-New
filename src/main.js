import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';

import { buildTicker } from './ui/ticker.js';
import { cycleHeroWord } from './ui/heroword.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Two-tier delivery contract (docs/build-plan.md §5).
 * Baseline devices get the full document with zero WebGL/scroll-jacking.
 */
function detectCapable() {
  if (reducedMotion) return false;
  const nav = navigator;
  const conn = nav.connection || {};
  if (conn.saveData) return false;
  if (/(^|-)2g$/.test(conn.effectiveType || '')) return false;
  if ((nav.deviceMemory || 8) < 4) return false;
  if ((nav.hardwareConcurrency || 8) < 4) return false;
  try {
    const c = document.createElement('canvas');
    if (!(c.getContext('webgl2') || c.getContext('webgl'))) return false;
  } catch {
    return false;
  }
  return true;
}

const capable = detectCapable();
const html = document.documentElement;

buildTicker();
if (!reducedMotion) cycleHeroWord();

if (capable) {
  html.classList.add('js-capable');
  // Preloader runs only where the heavy bundle loads behind it.
  Promise.all([
    import('./anim/preloader.js').then((m) => m.runPreloader()),
    import('./anim/scroll.js'),
    import('./webgl/stage.js'),
  ]).then(([, scroll, stage]) => {
    scroll.initScroll();
    stage.initStage().then(() => html.classList.add('webgl-on'));
    scroll.playIntro();
  }).catch((err) => {
    // Any failure: fall back to the baseline document rather than a broken page.
    console.error('[arvyox] capable tier failed, falling back', err);
    html.classList.remove('js-capable');
    html.classList.add('no-preloader');
    document.getElementById('preloader')?.classList.add('is-done');
  });
} else {
  html.classList.add('no-preloader');
}
