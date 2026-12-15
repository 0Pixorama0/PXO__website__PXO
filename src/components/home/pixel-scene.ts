import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const N = 9;
const GAP = 1.08;
const SIZE = 0.94;
const PALETTE = ["#5B2BE8", "#FF5A36", "#2E8BFF", "#FFB31A", "#FF4FA3"];

type Cell = {
  x: number;
  z: number;
  d: number;
  delay: number;
  lift: number;
  vel: number;
  phase: number;
  hop: number;
  from: THREE.Color;
  to: THREE.Color;
};

const BLANK = "#F2F0FA";

/* Colour wave: every few seconds a ripple crosses the field, and each block
   hops, flips half a turn and lands in a new colour as it passes. */
const WAVE_FIRST = 2.6;
const WAVE_EVERY = 5.5;
const WAVE_SPREAD = 0.11;
const WAVE_FLIP = 1.05;
const WAVE_ORIGINS = [
  [-4.3, 4.3],
  [4.3, -4.3],
  [0, 0],
  [4.3, 4.3],
];
const smooth = (p: number) => p * p * p * (p * (p * 6 - 15) + 10);

const easeBack = (p: number) => 1 + 2.5 * Math.pow(p - 1, 3) + 1.5 * Math.pow(p - 1, 2);

/* A 9 x 9 field of glossy rounded "pixels" that rise under the pointer.
   Returns a cleanup function, or undefined when WebGL is unavailable. */
export function mountPixelScene(
  host: HTMLElement,
  onReady: () => void,
  isShown: () => boolean,
): (() => void) | undefined {
  const hero = host.closest<HTMLElement>("[data-hero]") ?? host;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const small = window.innerWidth < 760;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return undefined;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
  /* Reading back shader logs forces a synchronous compile. */
  renderer.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const canvas = renderer.domElement;
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = small ? pmrem.fromScene(room, 0, 0.1, 100, { size: 64 }) : pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;

  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 200);
  const group = new THREE.Group();
  scene.add(group);

  const geo = new RoundedBoxGeometry(SIZE, SIZE, SIZE, small ? 3 : 5, 0.17);
  const mat = new THREE.MeshPhysicalMaterial({
    roughness: 0.3,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  });
  /* At block silhouettes the clearcoat Fresnel reaches 1 and swallows the base
     colour, leaving dotted black pixels on white blocks. Cap the angle. */
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );",
      "float dotNVcc = max( 0.3, dot( geometryClearcoatNormal, geometryViewDir ) );",
    );
  };
  const mesh = new THREE.InstancedMesh(geo, mat, N * N);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  group.add(mesh);

  /* Seeded, so the colour pattern is the same on every visit. */
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cells: Cell[] = [];
  const col = new THREE.Color();
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const x = (i - (N - 1) / 2) * GAP;
      const z = (j - (N - 1) / 2) * GAP;
      const d = Math.hypot(x, z);
      const coloured = rnd() < 0.44;
      col.set(coloured ? PALETTE[Math.floor(rnd() * PALETTE.length)] : BLANK);
      mesh.setColorAt(cells.length, col);
      cells.push({
        x,
        z,
        d,
        delay: d * 0.085 + rnd() * 0.18,
        lift: 0,
        vel: 0,
        phase: rnd() * Math.PI * 2,
        hop: coloured ? 0.18 + rnd() * 0.35 : rnd() * 0.12,
        from: col.clone(),
        to: col.clone(),
      });
    }
  }

  const groundGeo = new THREE.PlaneGeometry(80, 80);
  const groundMat = new THREE.ShadowMaterial({ opacity: 0.1 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -SIZE / 2 - 0.02;
  ground.receiveShadow = true;
  scene.add(ground);

  const sun = new THREE.DirectionalLight("#ffffff", 2.4);
  sun.position.set(-7, 16, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 512 : 1024, small ? 512 : 1024);
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 50 });
  sun.shadow.radius = 7;
  sun.shadow.bias = -0.0004;
  scene.add(sun, new THREE.HemisphereLight("#ffffff", "#e9e5f7", 0.55));

  /* The cube under the cursor springs up and floats; the ones beside it stir.
     Picking uses the resting tops of the cubes, not the moving meshes, so a
     cube cannot lift itself out from under the cursor and flicker. */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -SIZE / 2);
  const hit = new THREE.Vector3();
  let pointer: { x: number; z: number } | null = null;
  let px = 0;
  let py = 0;
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    px = ndc.x;
    py = ndc.y;
    ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(plane, hit)) {
      group.worldToLocal(hit);
      const edge = ((N - 1) / 2) * GAP;
      const inside = Math.abs(hit.x) < edge + GAP && Math.abs(hit.z) < edge + GAP;
      const snap = (v: number) => {
        const half = (N - 1) / 2;
        return (Math.min(N - 1, Math.max(0, Math.round(v / GAP + half))) - half) * GAP;
      };
      pointer = inside ? { x: snap(hit.x), z: snap(hit.z) } : null;
    } else pointer = null;
    if (pointer) host.dataset.hot = "";
    else delete host.dataset.hot;
  };
  const onLeave = () => {
    pointer = null;
    delete host.dataset.hot;
  };

  /* Waves are derived from the clock. Starting one reshuffles the existing
     colours, so the mix of white and coloured blocks never drifts. */
  let wave = -1;
  const startWave = (n: number) => {
    wave = n;
    const colours = cells.map((c) => c.to.clone());
    for (let i = colours.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [colours[i], colours[j]] = [colours[j], colours[i]];
    }
    cells.forEach((c, i) => {
      c.from.copy(c.to);
      c.to.copy(colours[i]);
    });
  };

  const dummy = new THREE.Object3D();
  let rx = 0;
  let ry = 0;
  let prev = 0;
  const draw = (t: number) => {
    const dt = Math.min(0.033, Math.max(0, t - prev));
    prev = t;
    const n = Math.floor((t - WAVE_FIRST) / WAVE_EVERY);
    if (n > wave) startWave(n);
    const waveT = t - WAVE_FIRST - wave * WAVE_EVERY;
    const [ox, oz] = WAVE_ORIGINS[Math.max(0, wave) % WAVE_ORIGINS.length];
    const scrolled = reduce ? 0 : Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight));
    ry += ((reduce ? 0 : px * 0.12) - ry) * 0.05;
    rx += ((reduce ? 0 : -py * 0.05) - rx) * 0.05;
    group.rotation.set(rx, -0.18 + ry + (reduce ? 0 : Math.sin(t * 0.12) * 0.05) + scrolled * 0.5, 0);

    cells.forEach((c, k) => {
      const p = reduce ? 1 : Math.min(1, Math.max(0, (t - 0.25 - c.delay) / 0.95));
      const drop = (1 - easeBack(p)) * 9;
      let target = 0;
      if (pointer) {
        const dist = Math.hypot(c.x - pointer.x, c.z - pointer.z);
        target = dist < 0.1 ? 1.35 : 0.42 * Math.exp(-(dist * dist) / 1.6);
      }
      /* Slightly underdamped spring: a small overshoot up, a soft landing. */
      c.vel += ((target - c.lift) * 90 - c.vel * 11) * dt;
      c.lift += c.vel * dt;
      const held = Math.min(1, Math.max(0, c.lift));
      const bob = Math.sin(t * 2.6 + c.phase) * 0.09 * held;
      const idle = reduce
        ? c.hop * 0.6
        : (Math.sin(t * 1.1 + c.phase) * 0.5 + 0.5) * c.hop + Math.sin(t * 0.8 + c.x * 0.5 + c.z * 0.3) * 0.1;

      const q =
        wave < 0 ? 0 : Math.min(1, Math.max(0, (waveT - Math.hypot(c.x - ox, c.z - oz) * WAVE_SPREAD) / WAVE_FLIP));
      mesh.setColorAt(k, col.lerpColors(c.from, c.to, smooth(q)));
      /* Reduced motion keeps the colour change and drops the movement. */
      const jump = reduce ? 0 : Math.sin(q * Math.PI) * 1.25;
      const flip = reduce ? 0 : smooth(q) * Math.PI;

      dummy.position.set(c.x, Math.max(0, idle + c.lift + bob) + jump + drop + scrolled * c.d * 0.35, c.z);
      dummy.rotation.set(
        held * (0.16 + Math.sin(t * 1.7 + c.phase) * 0.07) + flip,
        held * 0.35,
        -held * (0.12 + Math.cos(t * 1.4 + c.phase) * 0.07),
      );
      dummy.scale.setScalar(0.55 + 0.45 * Math.min(1, p * 1.4));
      dummy.updateMatrix();
      mesh.setMatrixAt(k, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    renderer.render(scene, camera);
  };

  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const dist = camera.aspect < 1.05 ? 34 : 30;
    camera.position.set(dist * 0.62, dist * 0.6, dist * 0.68);
    camera.lookAt(0, 0.4, 0);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  let visible = true;
  const io = new IntersectionObserver((es) => {
    visible = es[es.length - 1].isIntersecting;
  });

  io.observe(host);
  /* Also on with reduced motion: this is small, and only the visitor moves it. */
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);

  let raf = 0;
  let playing = false;
  let hiddenAt = 0;
  let disposed = false;
  let t0 = 0;
  let last = 0;
  /* 30fps is plenty for this on a phone, and halves the battery cost. */
  const minGap = small ? 30 : 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (!visible || document.hidden || performance.now() - last < minGap) return;
    const now = performance.now();
    if (isShown()) {
      hiddenAt = 0;
      /* Each turn replays the entrance and restarts the wave clock. */
      if (!playing) {
        playing = true;
        t0 = now;
        prev = 0;
        wave = -1;
      }
    } else {
      /* Keep moving through the fade out, then stop drawing. */
      hiddenAt ||= now;
      if (!playing || now - hiddenAt > 700) {
        playing = false;
        return;
      }
    }
    last = now;
    draw((now - t0) / 1000);
  };
  /* Compile shaders off the main thread, then start the clock. */
  renderer
    .compileAsync(scene, camera)
    .catch(() => undefined)
    .then(() => {
      if (disposed) return;
      onReady();
      loop();
    });

  return () => {
    disposed = true;
    delete host.dataset.hot;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
    mesh.dispose();
    geo.dispose();
    mat.dispose();
    groundGeo.dispose();
    groundMat.dispose();
    sun.dispose();
    room.dispose();
    env.dispose();
    pmrem.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
