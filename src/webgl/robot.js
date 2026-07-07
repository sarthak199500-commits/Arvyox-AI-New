import {
  Group,
  Box3,
  Vector3,
  Color,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Mesh,
  PlaneGeometry,
  MeshBasicMaterial,
  CanvasTexture,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import gsap from 'gsap';

/**
 * Loads the R4X Spline export, strips its baked stage, relights it as ours,
 * and gives it life: bob, blink, cursor-tracking, click delight.
 * Node map (verified against the binary): Robot > Helmet(ear×4, Shield) + Eyes + Collar×2 + Body.
 */
export async function loadRobot(stage) {
  const gltf = await new GLTFLoader().loadAsync(`${import.meta.env.BASE_URL}models/arvx.glb`);

  const source = gltf.scene.getObjectByName('Robot');
  const root = new Group(); // waypoint-driven transform
  const rig = new Group(); // idle life (bob/tilt), inside root
  root.add(rig);
  rig.add(source);

  // normalize in two passes: the Spline node carries a huge baked translation
  // that its own scale does not affect, so scale first, then re-measure and center.
  const size = new Box3().setFromObject(source).getSize(new Vector3());
  source.scale.setScalar(2.1 / size.y);
  source.updateMatrixWorld(true);
  const center = new Box3().setFromObject(source).getCenter(new Vector3());
  source.position.sub(center);

  // ————— materials —————
  // Node names mislead: 'Shield' is the outer glass visor, 'Eyes' is the inner
  // glowing head-ball (the color-cycling face from the reference scene).
  const porcelain = new MeshStandardMaterial({ color: 0xf4f4f6, roughness: 0.32, metalness: 0.06 });
  const dome = new MeshPhysicalMaterial({
    color: 0xd9c9ff,
    roughness: 0.22,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
    iridescence: 1,
    iridescenceIOR: 1.32,
    emissive: new Color(0x8a5aff),
    emissiveIntensity: 0.8,
  });
  const visor = new MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.16,
    roughness: 0.06,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    depthWrite: false,
  });

  const helmet = source.getObjectByName('Helmet');
  const eyesGroup = source.getObjectByName('Eyes');

  source.traverse((o) => {
    if (!o.isMesh) return;
    if (o.name.startsWith('Shield')) o.material = visor;
    else if (o.name.startsWith('Eyes')) o.material = dome;
    else o.material = porcelain;
  });

  // ————— contact shadow (radial gradient sprite) —————
  const shadow = makeContactShadow();
  shadow.position.y = -1.18;
  root.add(shadow);

  stage.scene.add(root);

  // ————— life —————
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', (e) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  });

  // "breathing" glow — the head-ball pulses like a voice waiting to speak
  const breath = { boost: 0 };
  (function breathe() {
    gsap.delayedCall(2.4 + Math.random() * 3.2, () => {
      gsap.timeline()
        .to(breath, { boost: 0.5, duration: 0.5, ease: 'sine.in' })
        .to(breath, { boost: 0, duration: 1.1, ease: 'sine.out' });
      breathe();
    });
  })();

  // click delight: squash-stretch + hue spin
  const hue = { v: 0.72, spin: 0 };
  window.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button')) return;
    gsap.timeline()
      .to(rig.scale, { x: 1.06, y: 0.92, z: 1.06, duration: 0.12, ease: 'power2.out' })
      .to(rig.scale, { x: 1, y: 1, z: 1, duration: 0.7, ease: 'elastic.out(1.1, 0.4)' });
    gsap.to(hue, { spin: hue.spin + 0.6, duration: 1.4, ease: 'expo.out' });
  });

  const robot = { root, rig, helmet, eyesGroup, dome, shadow, pointer, presence: { dim: 0 } };

  stage.updaters.push((t, dt) => {
    // eased cursor
    pointer.x += (pointer.tx - pointer.x) * Math.min(dt * 4.2, 1);
    pointer.y += (pointer.ty - pointer.y) * Math.min(dt * 4.2, 1);

    // idle bob + sway
    rig.position.y = Math.sin(t * 2.15) * 0.05;
    rig.rotation.z = Math.sin(t * 0.9) * 0.022;
    rig.rotation.y = pointer.x * 0.34;
    rig.rotation.x = pointer.y * 0.14;

    // the head leads the gaze
    if (helmet) {
      helmet.rotation.y = pointer.x * 0.3;
      helmet.rotation.x = pointer.y * 0.22;
    }
    if (eyesGroup) {
      eyesGroup.rotation.y = pointer.x * 0.3;
      eyesGroup.rotation.x = pointer.y * 0.22;
    }

    // iridescent head hue: cursor + slow drift + click spin (video's color cycle)
    const h = (0.62 + pointer.x * 0.14 + t * 0.012 + hue.spin) % 1;
    dome.emissive.setHSL(h, 0.85, 0.58);
    dome.color.setHSL((h + 0.08) % 1, 0.5, 0.78);
    dome.emissiveIntensity = (0.8 + robot.presence.dim * 0.7) * (1 + breath.boost);

    // shadow follows the bob
    const lift = (rig.position.y + 0.05) / 0.1;
    shadow.material.opacity = 0.34 - lift * 0.1;
    shadow.scale.setScalar(1 - lift * 0.06);

    // presence dim (Act II): sink the studio, keep the dome alive
    const dim = robot.presence.dim;
    stage.lights.hemi.intensity = 1.15 - dim * 0.92;
    stage.lights.key.intensity = 2.35 - dim * 1.8;
    stage.lights.fill.intensity = 0.55 - dim * 0.4;
  });

  return robot;
}

function makeContactShadow() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
  g.addColorStop(0, 'rgba(16,19,33,0.85)');
  g.addColorStop(0.55, 'rgba(16,19,33,0.28)');
  g.addColorStop(1, 'rgba(16,19,33,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const mesh = new Mesh(
    new PlaneGeometry(2.6, 1.05),
    new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, opacity: 0.34, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}
