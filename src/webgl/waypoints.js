import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { viewSizeAt } from './stage.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * The robot is one continuous actor travelling the page.
 * States use viewport-fraction coords (resize-safe), converted to world units per frame.
 * dim: 0 = full studio light (Act I/III), 1 = dusk (Act II).
 */
const STATES = {
  hero:    { fx: 0.175, fy: -0.045, scale: 1.04, rotY: -0.22, dim: 0, visible: 1 },
  story:   { fx: 0.36,  fy: -0.22,  scale: 0.5,  rotY: -0.5,  dim: 1, visible: 1 },
  caps:    { fx: 0.415, fy: 0.26,   scale: 0.3,  rotY: -0.45, dim: 1, visible: 1 },
  deep:    { fx: 0.46,  fy: 0.3,    scale: 0.24, rotY: -0.7,  dim: 1, visible: 0 },
  cta:     { fx: 0,     fy: 0.175,  scale: 0.38, rotY: 0,     dim: 0, visible: 1 },
};

// segment: from state -> to state across a trigger element's scroll span
const SEGMENTS = [
  { from: 'hero',  to: 'story', trigger: '#story',      start: 'top bottom', end: 'top top' },
  { from: 'story', to: 'caps',  trigger: '#capabilities', start: 'top bottom', end: 'top 30%' },
  { from: 'caps',  to: 'deep',  trigger: '#process',    start: 'top bottom', end: 'top 20%' },
  { from: 'deep',  to: 'deep2', trigger: '#industries', start: 'top bottom', end: 'bottom bottom' },
  { from: 'deep',  to: 'cta',   trigger: '#start',      start: 'top bottom', end: 'top 12%' },
];
STATES.deep2 = STATES.deep;

export function initWaypoints(stage, robot) {
  const current = { ...STATES.hero };
  const lerp = gsap.utils.interpolate;

  // mobile: robot sits centered-high in the hero, smaller overall
  const isNarrow = () => window.innerWidth < 760;

  function apply() {
    const { w, h } = viewSizeAt(0);
    const narrow = isNarrow();
    const mobileScale = narrow ? 0.48 : 1;
    robot.root.position.x = (narrow ? current.fx * 0.3 : current.fx) * w;
    robot.root.position.y = narrow
      ? gsap.utils.clamp(-0.35 * h, 0.3 * h, current.fy * h + h * 0.36)
      : current.fy * h;
    robot.root.scale.setScalar(current.scale * mobileScale);
    robot.root.rotation.y = current.rotY;
    robot.presence.dim = current.dim;
    robot.root.visible = current.visible > 0.02;
    stage.renderer.domElement.style.opacity = String(Math.min(1, current.visible * 1.4));
  }

  SEGMENTS.forEach(({ from, to, trigger, start, end }) => {
    const a = STATES[from];
    const b = STATES[to];
    const el = document.querySelector(trigger);
    if (!el) return;
    ScrollTrigger.create({
      trigger: el,
      start,
      end,
      scrub: 0.65,
      onUpdate(self) {
        const p = gsap.parseEase('power2.inOut')(self.progress);
        current.fx = lerp(a.fx, b.fx, p);
        current.fy = lerp(a.fy, b.fy, p);
        current.scale = lerp(a.scale, b.scale, p);
        current.rotY = lerp(a.rotY, b.rotY, p);
        current.dim = lerp(a.dim, b.dim, p);
        current.visible = lerp(a.visible, b.visible, p);
      },
    });
  });

  stage.updaters.push(apply);
  apply();
}
