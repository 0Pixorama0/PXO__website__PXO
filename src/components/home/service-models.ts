import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/* Live versions of the hero sculpture and the five service illustrations. Every piece springs out and
   floats under the cursor, like the hero blocks. One WebGL renderer draws every
   model on the list it is given and copies each result to that card's own 2D canvas, and it only runs
   while something is moving. */

const V = "#5B2BE8";
const O = "#FF5A36";
const B = "#2E8BFF";
const Y = "#FFB31A";
const P = "#FF4FA3";
const W = "#F6F5FB";
const DARK = "#1B1A2B";

type Vec = [number, number, number];

type Piece = {
  node: THREE.Object3D;
  home: THREE.Vector3;
  rot: THREE.Euler;
  /* Where it goes when hovered, and how much it tilts on the way. */
  dir: THREE.Vector3;
  tilt: number;
  /* A piece resting on another one travels with it. */
  on?: Piece;
  lift: number;
  vel: number;
  phase: number;
};

type Model = {
  group: THREE.Group;
  pieces: Piece[];
  links: { mesh: THREE.Mesh; a: Piece; b: Piece }[];
  /* Resting copies used for picking, so a piece cannot dodge the cursor. */
  proxies: THREE.Mesh[];
  centre: Vec;
  radius: number;
};

const UP: Vec = [0, 0.6, 0.15];

export function mountServiceModels(hosts: HTMLElement[]): (() => void) | undefined {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return undefined;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const trash: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(x: T) => (trash.push(x), x);

  const scene = new THREE.Scene();
  const pmrem = keep(new THREE.PMREMGenerator(renderer));
  const room = keep(new RoomEnvironment());
  scene.environment = keep(pmrem.fromScene(room, 0.04)).texture;
  scene.environmentIntensity = 0.5;

  const sun = new THREE.DirectionalLight("#ffffff", 2.2);
  sun.position.set(-5, 10, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 });
  sun.shadow.radius = 8;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun, new THREE.HemisphereLight("#ffffff", "#e9e5f7", 0.5));
  trash.push(sun);

  const ground = new THREE.Mesh(
    keep(new THREE.PlaneGeometry(60, 60)),
    keep(new THREE.ShadowMaterial({ color: "#1a0f4a", opacity: 0.16 })),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const mats = new Map<string, THREE.MeshPhysicalMaterial>();
  const mat = (color: string) => {
    let m = mats.get(color);
    if (!m) {
      m = keep(
        new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 }),
      );
      /* Same silhouette fix as the hero blocks. */
      m.onBeforeCompile = (shader) => {
        shader.fragmentShader = shader.fragmentShader.replace(
          "float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );",
          "float dotNVcc = max( 0.3, dot( geometryClearcoatNormal, geometryViewDir ) );",
        );
      };
      mats.set(color, m);
    }
    return m;
  };
  const solid = (geo: THREE.BufferGeometry, color: string) => {
    const m = new THREE.Mesh(keep(geo), mat(color));
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };
  const box = (w: number, h: number, d: number, color: string, r = 0.1) =>
    solid(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2)), color);
  const ball = (r: number, color: string) => solid(new THREE.SphereGeometry(r, 40, 28), color);
  const ring = (r: number, tube: number, color: string) => {
    const m = solid(new THREE.TorusGeometry(r, tube, 18, 48), color);
    m.geometry.rotateX(Math.PI / 2);
    return m;
  };

  const make = (centre: Vec, radius: number, turn: number) => {
    const model: Model = { group: new THREE.Group(), pieces: [], links: [], proxies: [], centre, radius };
    model.group.rotation.y = turn;
    const add = (
      mesh: THREE.Mesh,
      at: Vec,
      o: { rot?: Vec; dir?: Vec; tilt?: number; on?: Piece } = {},
    ) => {
      const piece: Piece = {
        node: mesh,
        home: new THREE.Vector3(...at),
        rot: new THREE.Euler(...(o.rot ?? [0, 0, 0])),
        dir: new THREE.Vector3(...(o.dir ?? UP)),
        tilt: o.tilt ?? 1,
        on: o.on,
        lift: 0,
        vel: 0,
        phase: model.pieces.length * 1.7,
      };
      const proxy = new THREE.Mesh(mesh.geometry);
      proxy.position.copy(piece.home);
      proxy.rotation.copy(piece.rot);
      proxy.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), turn);
      proxy.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), turn));
      proxy.updateMatrixWorld();
      model.proxies.push(proxy);
      model.pieces.push(piece);
      model.group.add(mesh);
      return piece;
    };
    return { model, add };
  };

  const build: Record<string, () => Model> = {
    hero() {
      const { model, add } = make([0.08, 1.68, 0.4], 4.15, 0);
      const up: Vec = [0, 0.5, 0.1];
      const column = add(box(1.4, 3.25, 1.4, V, 0.14), [0, 1.63, 0], { rot: [0, -0.66, 0], dir: up, tilt: 0.3 });
      add(ball(0.74, P), [0, 3.99, 0], { on: column });
      const blue = add(box(1.2, 1.2, 1.2, B, 0.14), [-1.75, 0.61, -0.5], { rot: [0, -0.7, 0], dir: up, tilt: 0.5 });
      add(box(0.86, 0.86, 0.86, P, 0.11), [-1.5, 1.65, -0.5], { rot: [0, -0.3, 0], on: blue });
      const red = add(box(1.45, 1.35, 1.45, O, 0.15), [1.6, 0.68, 0.75], { rot: [0, -0.55, 0], dir: up, tilt: 0.3 });
      add(box(1.5, 1.5, 1.5, Y, 0.17), [1.55, 2.11, 0.7], { rot: [0, 0.12, 0], on: red });
      add(box(0.62, 0.62, 0.62, O, 0.09), [-3.1, 0.32, -0.1], { rot: [0, 0.2, 0] });
      add(ring(0.62, 0.23, Y), [-1.35, 0.24, 1.75]);
      add(box(0.82, 0.82, 0.82, V, 0.1), [0.15, 0.42, 2.1], { rot: [0, 0.15, 0] });
      add(ball(0.5, B), [1.95, 0.51, 2.35]);
      return model;
    },
    ai() {
      const { model, add } = make([0, 2.25, 0], 2.75, 0.12);
      const hub = add(ball(0.62, V), [0, 2.4, 0], { dir: [0, 0.25, 0.8] });
      const blue = add(ball(0.33, B), [-0.2, 3.65, -0.5], { dir: [-0.1, 0.5, 0.3] });
      const right = add(ball(0.32, P), [1.3, 3.35, -0.4], { dir: [0.4, 0.4, 0.3] });
      const left = add(ball(0.4, P), [-1.45, 1.9, 0.3], { dir: [-0.5, 0.35, 0.3] });
      const low = add(ball(0.54, V), [1.25, 1.45, 0.6], { dir: [0.45, 0.2, 0.5] });
      const base = add(ball(0.45, Y), [0, 0.75, 0.7], { dir: [0, 0.4, 0.6] });
      const pairs = [
        [hub, blue],
        [hub, low],
        [hub, base],
        [blue, right],
        [blue, left],
        [right, low],
      ];
      const rod = new THREE.CylinderGeometry(0.055, 0.055, 1, 14);
      pairs.forEach(([a, b]) => {
        const mesh = solid(rod, "#C9C4DE");
        model.links.push({ mesh, a, b });
        model.group.add(mesh);
      });
      return model;
    },
    cloud() {
      const { model, add } = make([0, 1.3, 0], 2.7, 0.42);
      /* Servers slide out of the stack like drawers. */
      for (let i = 0; i < 4; i++) {
        const slab = box(3, 0.56, 1.9, i % 2 ? W : B, 0.14);
        [0, 1].forEach((k) => {
          const led = ball(0.07, i === 2 && k === 0 ? Y : "#19C37D");
          led.position.set(-1.2 + k * 0.26, 0, 0.94);
          led.castShadow = false;
          slab.add(led);
        });
        add(slab, [0, 0.3 + i * 0.68, 0], { dir: [0, 0.03, 0.95], tilt: 0 });
      }
      add(box(0.62, 0.62, 0.62, Y, 0.12), [-2.1, 0.32, 0.5], { rot: [0, 0.3, 0] });
      add(ball(0.45, V), [2.15, 0.46, 0.85]);
      return model;
    },
    mobile() {
      const { model, add } = make([0, 1.7, 0], 2.55, 0.3);
      const phone = box(1.55, 3.1, 0.22, DARK, 0.1);
      const screen = box(1.38, 2.9, 0.06, O, 0.03);
      screen.position.z = 0.1;
      phone.add(screen);
      /* Product name on the screen, drawn to a canvas so it needs no font
         or image request. It is a child of the phone, so it moves with it. */
      const label = new THREE.Mesh(
        keep(new THREE.PlaneGeometry(1.24, 2.7)),
        keep(
          new THREE.MeshBasicMaterial({ map: keep(screenText()), transparent: true, toneMapped: false }),
        ),
      );
      label.position.z = 0.134;
      phone.add(label);
      add(phone, [0, 1.85, 0], { rot: [-0.08, 0, -0.06], dir: [0, 0.3, 0.6], tilt: 0.6 });
      add(box(0.55, 0.55, 0.55, B, 0.1), [-1.6, 2.15, 0.2], { rot: [0.3, 0.4, 0.2] });
      add(box(0.52, 0.52, 0.52, Y, 0.1), [1.35, 2.6, 0.1], { rot: [0.2, -0.3, 0.1] });
      add(box(0.64, 0.64, 0.64, P, 0.12), [1.45, 1.35, 0.4], { rot: [0.1, 0.5, -0.2] });
      add(ball(0.38, P), [-1.5, 0.39, 0.7]);
      return model;
    },
    product() {
      const { model, add } = make([0, 1.15, 0.2], 2.7, 0.42);
      /* Bricks pull forward out of the wall, so they never cut through it. */
      const out = { dir: [0, 0.04, 0.8] as Vec, tilt: 0 };
      [V, B, O].forEach((c, i) => add(box(1.18, 0.82, 1.05, c, 0.13), [(i - 1) * 1.22, 0.42, 0], out));
      [Y, P].forEach((c, i) => add(box(1.18, 0.82, 1.05, c, 0.13), [(i - 0.5) * 1.22, 1.26, 0], out));
      const top = add(box(1.18, 0.82, 1.05, V, 0.13), [0, 2.1, 0]);
      add(ring(0.2, 0.075, Y), [0, 2.58, 0], { on: top });
      add(box(1.1, 0.82, 1.05, P, 0.15), [1.25, 0.42, 1.75], { rot: [0, -0.25, 0] });
      return model;
    },
    growth() {
      const { model, add } = make([0.1, 1.95, 0], 2.7, 0.3);
      let last: Piece | undefined;
      (
        [
          [P, 0.8],
          [O, 1.35],
          [Y, 2.05],
          [V, 3],
        ] as [string, number][]
      ).forEach(([c, h], i) => {
        last = add(box(0.72, h, 0.72, c, 0.11), [(i - 1.5) * 0.92, h / 2, 0], { dir: [0, 0.6, 0], tilt: 0.35 });
      });
      add(ball(0.38, B), [1.38, 3.39, 0], { on: last });
      add(ring(0.34, 0.13, O), [-0.75, 0.14, 1.2]);
      return model;
    },
  };

  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const up = new THREE.Vector3(0, 1, 0);
  const tmp = new THREE.Vector3();

  const cards = hosts.flatMap((host) => {
    const model = build[host.dataset.model ?? ""]?.();
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!model || !ctx) return [];
    model.group.visible = false;
    scene.add(model.group);
    host.appendChild(canvas);
    return [{ host, canvas, ctx, model, w: 0, h: 0, hot: -1, live: true }];
  });
  type Card = (typeof cards)[number];

  const aim = (c: Card) => {
    const [x, y, z] = c.model.centre;
    camera.aspect = c.w / c.h;
    const half = THREE.MathUtils.degToRad(camera.fov / 2);
    const dist = c.model.radius / Math.sin(Math.min(half, Math.atan(Math.tan(half) * camera.aspect)));
    camera.position.set(x, y + dist * 0.34, z + dist * 0.94);
    camera.lookAt(x, y, z);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  };

  const pose = (c: Card, t: number, dt: number) => {
    const { pieces, links } = c.model;
    let moving = c.hot >= 0;
    pieces.forEach((p, i) => {
      let target = 0;
      if (c.hot === i) target = 1;
      else if (c.hot >= 0) target = 0.1 * Math.exp(-p.home.distanceToSquared(pieces[c.hot].home) / 2);
      p.vel += ((target - p.lift) * 90 - p.vel * 11) * dt;
      p.lift += p.vel * dt;
      if (Math.abs(target - p.lift) + Math.abs(p.vel) > 0.002) moving = true;
      const held = Math.min(1, Math.max(0, p.lift));
      p.node.position.copy(p.home).addScaledVector(p.dir, p.lift);
      p.node.position.y += Math.sin(t * 2.6 + p.phase) * 0.05 * held * (p.tilt ? 1 : 0.3);
      if (p.on) p.node.position.add(tmp.copy(p.on.node.position).sub(p.on.home));
      const k = held * p.tilt;
      p.node.rotation.set(
        p.rot.x + k * (0.14 + Math.sin(t * 1.7 + p.phase) * 0.06),
        p.rot.y + k * 0.35,
        p.rot.z - k * (0.1 + Math.cos(t * 1.4 + p.phase) * 0.06),
      );
    });
    links.forEach(({ mesh, a, b }) => {
      tmp.copy(b.node.position).sub(a.node.position);
      mesh.scale.y = tmp.length();
      mesh.position.copy(a.node.position).addScaledVector(tmp, 0.5);
      mesh.quaternion.setFromUnitVectors(up, tmp.normalize());
    });
    c.live = moving;
  };

  let bufW = 0;
  let bufH = 0;
  const paint = (c: Card) => {
    if (c.w > bufW || c.h > bufH) {
      bufW = Math.max(bufW, c.w);
      bufH = Math.max(bufH, c.h);
      renderer.setSize(bufW, bufH, false);
    }
    renderer.setViewport(0, 0, c.w, c.h);
    aim(c);
    c.model.group.visible = true;
    renderer.render(scene, camera);
    c.model.group.visible = false;
    const { width, height } = c.canvas;
    c.ctx.clearRect(0, 0, width, height);
    c.ctx.drawImage(renderer.domElement, 0, renderer.domElement.height - height, width, height, 0, 0, width, height);
    c.host.dataset.ready = "";
  };

  let raf = 0;
  let prev = 0;
  let compiled = false;
  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(0.033, Math.max(0, (now - prev) / 1000));
    prev = now;
    cards.forEach((c) => {
      if (!c.live || !c.w) return;
      pose(c, now / 1000, dt);
      paint(c);
    });
    if (cards.some((c) => c.live && c.w)) raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    if (!raf && compiled) {
      prev = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };

  const ro = new ResizeObserver((entries) => {
    entries.forEach((e) => {
      const c = cards.find((x) => x.host === e.target)!;
      c.w = Math.round(e.contentRect.width);
      c.h = Math.round(e.contentRect.height);
      c.canvas.width = Math.floor(c.w * dpr);
      c.canvas.height = Math.floor(c.h * dpr);
      c.live = true;
    });
    wake();
  });

  const offs = cards.map((c) => {
    ro.observe(c.host);
    const set = (i: number) => {
      if (i === c.hot) return;
      c.hot = i;
      if (i >= 0) c.host.dataset.hot = "";
      else delete c.host.dataset.hot;
      c.live = true;
      wake();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !c.w) return;
      const r = c.canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      aim(c);
      ray.setFromCamera(ndc, camera);
      const first = ray.intersectObjects(c.model.proxies, false)[0];
      set(first ? c.model.proxies.indexOf(first.object as THREE.Mesh) : -1);
    };
    const leave = () => set(-1);
    c.host.addEventListener("pointermove", move);
    c.host.addEventListener("pointerleave", leave);
    return () => {
      c.host.removeEventListener("pointermove", move);
      c.host.removeEventListener("pointerleave", leave);
    };
  });

  let disposed = false;
  cards.forEach((c) => (c.model.group.visible = true));
  const ready = renderer.compileAsync(scene, camera).catch(() => undefined);
  cards.forEach((c) => (c.model.group.visible = false));
  ready.then(() => {
    if (disposed) return;
    compiled = true;
    wake();
  });

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    offs.forEach((off) => off());
    cards.forEach((c) => {
      c.canvas.remove();
      delete c.host.dataset.ready;
      delete c.host.dataset.hot;
    });
    trash.forEach((x) => x.dispose());
    renderer.dispose();
  };
}

/* "PXO AI" set on a transparent canvas, sized to the phone screen's
   proportions so the letters are not stretched. */
function screenText(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 1115;
  const g = c.getContext("2d");
  if (g) {
    g.fillStyle = "#ffffff";
    g.textAlign = "center";
    g.textBaseline = "middle";
    const face = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    g.font = `900 168px ${face}`;
    g.fillText("PXO", 256, 490);
    g.font = `800 120px ${face}`;
    g.fillText("AI", 256, 640);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
