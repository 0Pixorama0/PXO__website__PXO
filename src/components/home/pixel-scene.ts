import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/* The hero's block scene: a 9 x 9 field of glossy "pixels" drops in, then
   the blocks lift off and build the PX mark, bottom row first. Once built,
   the cursor pushes blocks out of the wall and they spring back, and every
   few seconds a ripple rolls across the letters. The blocks the mark does not
   need hop down in front of it. */

const N = 9;
const GAP = 1.08;
const SIZE = 0.94;
const BLANK = "#F2F0FA";
const PALETTE = ["#5B2BE8", "#FF5A36", "#2E8BFF", "#FFB31A", "#FF4FA3"];
/* Left to right across the mark: blue, violet, pink, coral, amber. */
const SPECTRUM = ["#2E8BFF", "#5B2BE8", "#9B3FE0", "#FF4FA3", "#FF5A36", "#FFB31A"];

/* The mark, one character per block. Two-block strokes keep it chunky. */
const MARK = [
  "######...##...##",
  "#######..##...##",
  "##...##...##.##.",
  "##...##....###..",
  "#######....###..",
  "######.....###..",
  "##........##.##.",
  "##.......##...##",
  "##.......##...##",
];
const ROWS = MARK.length;
const COLS = MARK[0].length;

const BUILD_AT = 1.35;
const ROW_STEP = 0.085;
const FLIGHT = 0.95;
const RIPPLE_FIRST = 4.2;
const RIPPLE_EVERY = 4.8;

type Cube = {
  /* resting place in the field */
  gx: number;
  gz: number;
  /* place in the mark, or on the floor for spares */
  tx: number;
  ty: number;
  tz: number;
  spare: boolean;
  delay: number;
  spin: THREE.Vector3;
  arc: number;
  push: number;
  vel: number;
  phase: number;
  hop: number;
  from: THREE.Color;
  to: THREE.Color;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (p: number) => p * p * p * (p * (p * 6 - 15) + 10);
const easeBack = (p: number) => 1 + 2.5 * Math.pow(p - 1, 3) + 1.5 * Math.pow(p - 1, 2);
const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

/* Returns a cleanup function, or undefined when WebGL is unavailable. */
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

  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 300);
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

  /* Seeded, so the scene is the same on every visit. */
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* Places in the mark, bottom-left at x = -width/2, y = 0. */
  const targets: { x: number; y: number; row: number; col: number }[] = [];
  MARK.forEach((line, r) =>
    [...line].forEach((ch, c) => {
      if (ch !== "#") return;
      const row = ROWS - 1 - r;
      targets.push({ x: (c - (COLS - 1) / 2) * GAP, y: row * GAP, row, col: c });
    }),
  );

  /* The field, sorted left to right so each block flies roughly straight up
     to its letter instead of crossing the others. */
  const field: { x: number; z: number }[] = [];
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) field.push({ x: (i - (N - 1) / 2) * GAP, z: (j - (N - 1) / 2) * GAP });
  const spareCount = field.length - targets.length;
  /* Spares are picked evenly through the field, then the rest go to the mark. */
  const spareIdx = new Set(Array.from({ length: spareCount }, (_, i) => Math.floor(((i + 0.5) * field.length) / spareCount)));
  const builders = field.filter((_, i) => !spareIdx.has(i)).sort((a, b) => a.x - b.x || a.z - b.z);
  const sortedTargets = [...targets].sort((a, b) => a.x - b.x || a.y - b.y);

  const cubes: Cube[] = [];
  const col = new THREE.Color();
  const startColour = () => (rnd() < 0.44 ? PALETTE[Math.floor(rnd() * PALETTE.length)] : BLANK);

  builders.forEach((g, i) => {
    const t = sortedTargets[i];
    /* Mostly a smooth sweep through the spectrum, with the odd neighbour mixed in. */
    const u = (t.col / (COLS - 1)) * 0.85 + (t.row / (ROWS - 1)) * 0.15;
    const jitter = rnd() < 0.18 ? (rnd() < 0.5 ? -1 : 1) : 0;
    const k = Math.min(SPECTRUM.length - 1, Math.max(0, Math.floor(u * SPECTRUM.length) + jitter));
    cubes.push({
      gx: g.x,
      gz: g.z,
      tx: t.x,
      ty: t.y,
      tz: 0,
      spare: false,
      delay: BUILD_AT + t.row * ROW_STEP + t.col * 0.012 + rnd() * 0.07,
      spin: new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(Math.PI * 2),
      arc: 2.2 + rnd() * 1.6,
      push: 0,
      vel: 0,
      phase: rnd() * Math.PI * 2,
      hop: 0,
      from: new THREE.Color(startColour()),
      to: new THREE.Color(SPECTRUM[k]),
    });
  });

  /* Spare blocks land on the floor in front of the mark and keep hopping. */
  const spareSpots = [
    [-7.4, 2.6],
    [-5.2, 4.1],
    [-2.6, 2.9],
    [1.4, 4.3],
    [3.9, 2.7],
    [6.3, 3.9],
    [8.2, 2.4],
    [-8.6, 4.4],
  ];
  field
    .filter((_, i) => spareIdx.has(i))
    .forEach((g, i) => {
      const [sx, sz] = spareSpots[i % spareSpots.length];
      const c = i % 3 === 0 ? BLANK : PALETTE[i % PALETTE.length];
      cubes.push({
        gx: g.x,
        gz: g.z,
        tx: sx,
        ty: 0,
        tz: sz,
        spare: true,
        delay: BUILD_AT + 0.3 + i * 0.09,
        spin: new THREE.Vector3(0, (rnd() - 0.5) * Math.PI, 0),
        arc: 1.4 + rnd(),
        push: 0,
        vel: 0,
        phase: rnd() * Math.PI * 2,
        hop: 0.25 + rnd() * 0.45,
        from: new THREE.Color(startColour()),
        to: new THREE.Color(c),
      });
    });

  cubes.forEach((c, k) => mesh.setColorAt(k, c.from));

  const groundGeo = new THREE.PlaneGeometry(120, 120);
  const groundMat = new THREE.ShadowMaterial({ opacity: 0.1 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -SIZE / 2 - 0.02;
  ground.receiveShadow = true;
  scene.add(ground);

  const sun = new THREE.DirectionalLight("#ffffff", 2.4);
  sun.position.set(-8, 18, 14);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 512 : 1024, small ? 512 : 1024);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 });
  sun.shadow.radius = 7;
  sun.shadow.bias = -0.0004;
  scene.add(sun, new THREE.HemisphereLight("#ffffff", "#e9e5f7", 0.6));

  /* The cursor is traced onto the face of the mark: blocks near it are pushed
     out toward the viewer and tumble a little, then spring back. */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const face = new THREE.Plane(new THREE.Vector3(0, 0, 1), -SIZE / 2);
  const hit = new THREE.Vector3();
  const inv = new THREE.Matrix4();
  const localRay = new THREE.Ray();
  const halfW = (COLS * GAP) / 2;
  let pointer: { x: number; y: number } | null = null;
  let px = 0;
  let py = 0;
  let built = false;
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    px = ndc.x;
    py = ndc.y;
    ray.setFromCamera(ndc, camera);
    inv.copy(group.matrixWorld).invert();
    localRay.copy(ray.ray).applyMatrix4(inv);
    pointer = null;
    if (built && localRay.intersectPlane(face, hit)) {
      const inside = Math.abs(hit.x) < halfW + 1 && hit.y > -1 && hit.y < ROWS * GAP + 1;
      if (inside) pointer = { x: hit.x, y: hit.y };
    }
    if (pointer) host.dataset.hot = "";
    else delete host.dataset.hot;
  };
  const onLeave = () => {
    pointer = null;
    delete host.dataset.hot;
  };

  const dummy = new THREE.Object3D();
  const centre = new THREE.Vector3();
  let rx = 0;
  let ry = 0;
  let prev = 0;
  const draw = (t: number) => {
    const dt = Math.min(0.033, Math.max(0, t - prev));
    prev = t;
    const scrolled = reduce ? 0 : Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight));
    ry += ((reduce ? 0 : px * 0.16) - ry) * 0.05;
    rx += ((reduce ? 0 : -py * 0.05) - rx) * 0.05;
    group.rotation.set(rx, -0.34 + ry + (reduce ? 0 : Math.sin(t * 0.14) * 0.06) + scrolled * 0.45, 0);

    built = t > BUILD_AT + ROWS * ROW_STEP + COLS * 0.012 + FLIGHT + 0.1;
    const rippleN = Math.floor((t - RIPPLE_FIRST) / RIPPLE_EVERY);
    const rippleT = t - RIPPLE_FIRST - rippleN * RIPPLE_EVERY;
    const rippleFromLeft = rippleN % 2 === 0;

    cubes.forEach((c, k) => {
      /* 1. the field drops in */
      /* The build is a one-off entrance, so it plays even with reduced
         motion, as the other homepage entrances do; the continuous motion
         after it (sway, ripple, hop, scroll) is what reduced motion drops. */
      const enter = clamp01((t - 0.2 - Math.hypot(c.gx, c.gz) * 0.06) / 0.9);
      const drop = (1 - easeBack(enter)) * 9;
      /* 2. the block flies to its place */
      const f = clamp01((t - c.delay) / FLIGHT);
      const e = easeInOut(f);
      const x = c.gx + (c.tx - c.gx) * e;
      const z = c.gz + (c.tz - c.gz) * e;
      let y = c.ty * e + Math.sin(Math.PI * e) * c.arc + drop;
      mesh.setColorAt(k, col.lerpColors(c.from, c.to, smooth(clamp01(f * 1.4))));

      /* 3. once placed: idle, ripple and the cursor */
      let pz = 0;
      let rotX = (1 - e) * c.spin.x;
      let rotY = (1 - e) * c.spin.y;
      let rotZ = (1 - e) * c.spin.z;
      if (c.spare) {
        if (!reduce && f >= 1) y += Math.abs(Math.sin(t * 1.6 + c.phase)) * c.hop;
      } else if (f >= 1) {
        let target = 0;
        if (pointer) {
          const d2 = (c.tx - pointer.x) ** 2 + (c.ty - pointer.y) ** 2;
          target = 1.9 * Math.exp(-d2 / 1.3);
        }
        /* Slightly underdamped spring: a small overshoot out, a soft return. */
        c.vel += ((target - c.push) * 90 - c.vel * 11) * dt;
        c.push += c.vel * dt;
        const held = clamp01(c.push);
        pz = c.push + (reduce ? 0 : Math.sin(t * 1.3 + c.tx * 0.35 + c.ty * 0.5) * 0.06);
        rotX += held * 0.35;
        rotY += held * 0.25;
        if (!reduce && rippleN >= 0) {
          const lead = rippleFromLeft ? c.tx + halfW : halfW - c.tx;
          const q = clamp01((rippleT - lead * 0.05 - c.ty * 0.02) / 0.6);
          const bump = Math.sin(q * Math.PI);
          pz += bump * 0.7;
          rotX += smooth(q) * (Math.PI / 2);
        }
      }

      /* Scrolling away loosens the mark, as if it is coming apart again. */
      const loosen = scrolled * (c.spare ? 0.6 : 1);
      dummy.position.set(
        x + loosen * c.tx * 0.12,
        Math.max(0, y) + loosen * (c.ty * 0.25 + 0.4),
        z + pz + loosen * Math.sin(c.phase) * 2.2,
      );
      dummy.rotation.set(rotX + loosen * c.spin.x * 0.2, rotY + loosen * c.spin.y * 0.2, rotZ);
      dummy.scale.setScalar(0.55 + 0.45 * Math.min(1, enter * 1.4));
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
    /* Frame the whole mark: narrower boxes need the camera further back. */
    const fit = Math.max(1, 1.15 / camera.aspect);
    const dist = 57 * fit;
    const el = 0.27;
    centre.set(0.2, (ROWS * GAP) / 2 - 0.2, 1.2);
    camera.position.set(0, centre.y + Math.sin(el) * dist, centre.z + Math.cos(el) * dist);
    camera.lookAt(centre);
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
      /* Each turn replays the build from the field. */
      if (!playing) {
        playing = true;
        t0 = now;
        prev = 0;
        cubes.forEach((c) => {
          c.push = 0;
          c.vel = 0;
        });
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
