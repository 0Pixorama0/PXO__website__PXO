"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import h from "./hero.module.css";

/* The developer as a live 3D model. It turns slowly on its own and can be
   dragged round; a flick keeps it spinning, then it eases back to the slow
   turn. It only renders while on screen. onReady fires once the model is
   drawn, so the still picture underneath can fade out. */
export function HeroModel({ onReady }: { onReady: () => void }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let disposed = false;

    const DISC = 0.025;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.localClippingEnabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d2f2, 2.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(2.5, 4, 3.5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc4b5fd, 1.4);
    rim.position.set(-3, 2.5, -3);
    scene.add(rim);

    const pivot = new THREE.Group();
    scene.add(pivot);

    const size = () => {
      const w = el.clientWidth;
      const hh = el.clientHeight;
      if (!w || !hh) return;
      renderer.setSize(w, hh, false);
      camera.aspect = w / hh;
      camera.updateProjectionMatrix();
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);

    /* Turning: a slow idle spin, plus drag with momentum. */
    let angle = Math.PI - 0.35;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    const IDLE = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.0035;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      vel = 0;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      vel = dx * 0.008;
      angle += vel;
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      el.style.cursor = "";
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);

    let visible = true;
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) loop();
    });
    io.observe(el);

    let raf = 0;
    const clock = new THREE.Clock();
    const loop = () => {
      cancelAnimationFrame(raf);
      if (disposed || !visible) return;
      raf = requestAnimationFrame(loop);
      const t = clock.getElapsedTime();
      if (!dragging) {
        vel += (IDLE - vel) * 0.04;
        angle += vel;
      }
      pivot.rotation.y = angle;
      pivot.position.y = IDLE ? Math.sin(t * 1.1) * 0.012 : 0;
      renderer.render(scene, camera);
    };

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      "/models/developer.glb",
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        /* The generated mesh stands on a dark disc: cut it off below the
           soles with a clipping plane. */
        const raw = new THREE.Box3().setFromObject(model);
        const clip = [new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)];
        model.traverse((o) => {
          const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
          if (m && "roughness" in m) {
            m.roughness = 0.62;
            m.metalness = 0;
            /* The texture carries the dark studio light it was made in;
               lift it so the hoodie reads as the brand purple on white. */
            if (m.map) {
              m.emissive = new THREE.Color(0xffffff);
              m.emissiveMap = m.map;
              m.emissiveIntensity = 0.55;
            }
            m.clippingPlanes = clip;
          }
        });
        /* Centre on the feet and fit the height to the frame. */
        const c = raw.getCenter(new THREE.Vector3());
        const s = raw.getSize(new THREE.Vector3());
        const cut = s.y * DISC;
        model.position.set(-c.x, -raw.min.y - cut, -c.z);
        pivot.add(model);
        const tall = s.y - cut;
        const vf = THREE.MathUtils.degToRad(camera.fov / 2);
        const hf = Math.atan(Math.tan(vf) * camera.aspect);
        const dist = ((tall * 0.5) / Math.tan(vf)) * 1.02 + s.z * 0.15;
        void hf;
        camera.position.set(0, tall * 0.5, dist);
        camera.lookAt(0, tall * 0.5, 0);
        loop();
        requestAnimationFrame(() => !disposed && onReady());
      },
      undefined,
      () => {
        /* Keep the still picture if the model can't load. */
      },
    );

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose();
        const m = mesh.material as THREE.MeshStandardMaterial | undefined;
        m?.map?.dispose();
        m?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);

  return <div ref={box} className={h.model} title="Drag to turn" />;
}
