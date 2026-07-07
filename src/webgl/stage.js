import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  DirectionalLight,
  HemisphereLight,
  PointLight,
  Clock,
  SRGBColorSpace,
  ACESFilmicToneMapping,
} from 'three';
import { loadRobot } from './robot.js';
import { initWaypoints } from './waypoints.js';

export const stage = {
  renderer: null,
  scene: null,
  camera: null,
  lights: {},
  updaters: [],
  running: true,
};

export async function initStage() {
  const canvasHost = document.createElement('div');
  canvasHost.className = 'gl-stage';
  document.body.appendChild(canvasHost);

  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  const dprCap = (navigator.deviceMemory || 8) < 6 ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, dprCap));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  canvasHost.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 60);
  camera.position.set(0, 0.15, 8.2);

  // studio lighting: soft hemi base, warm key, cool rim
  const hemi = new HemisphereLight(0xffffff, 0xd8dae0, 1.15);
  const key = new DirectionalLight(0xffffff, 2.35);
  key.position.set(2.6, 4.2, 4.4);
  const rim = new PointLight(0x9aa8ff, 14, 24);
  rim.position.set(-3.4, 2.2, -3.6);
  const fill = new DirectionalLight(0xfff2e2, 0.55);
  fill.position.set(-2.2, -1.4, 3.2);
  scene.add(hemi, key, rim, fill);

  Object.assign(stage, { renderer, scene, camera, lights: { hemi, key, rim, fill } });

  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', () => {
    stage.running = document.visibilityState === 'visible';
  });

  const clock = new Clock();
  renderer.setAnimationLoop(() => {
    if (!stage.running) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    stage.updaters.forEach((fn) => fn(t, dt));
    renderer.render(scene, camera);
  });

  const robot = await loadRobot(stage);
  initWaypoints(stage, robot);
  stage.robot = robot;
  if (import.meta.env.DEV || window.__ARVYOX_DEBUG__) window.__stage = stage;
  return stage;
}

function onResize() {
  const { renderer, camera } = stage;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

/** World-space width/height helpers at the robot's depth plane. */
export function viewSizeAt(z = 0) {
  const { camera } = stage;
  const dist = camera.position.z - z;
  const h = 2 * dist * Math.tan((camera.fov * Math.PI) / 360);
  return { w: h * camera.aspect, h };
}
