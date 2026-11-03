"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import type { Group, Mesh } from "three";
import { MathUtils } from "three";

/* The PXO mark as real glass: the rounded PX tile plus the violet ring that
   reads as the O. Lit by light forms in the brand colours rather than a
   downloaded HDRI, so the reflections stay on palette and nothing extra goes
   over the wire.

   Cost control, in order of weight:
   - one MeshTransmissionMaterial (it renders the scene to a buffer); every
     other pane uses physical transmission, which only samples the env map
   - samples 4 / resolution 256
   - dpr capped at 1.6
   - the loop only runs while the canvas is on screen                        */

type Theme = "light" | "dark";

function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    const read = (): Theme => {
      const attr = document.documentElement.getAttribute("data-theme");
      if (attr === "dark" || attr === "light") return attr;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    };
    setTheme(read());
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onMq = () => setTheme(read());
    mq.addEventListener("change", onMq);
    const obs = new MutationObserver(() => setTheme(read()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      mq.removeEventListener("change", onMq);
      obs.disconnect();
    };
  }, []);
  return theme;
}

/* Small satellites. Physical transmission, not the FBO material. */
function Shard({
  position,
  rotation,
  scale,
  color,
  speed,
  still,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  speed: number;
  still: boolean;
}) {
  const ref = useRef<Mesh>(null);
  const seed = useMemo(() => Math.random() * 10, []);
  useFrame((state) => {
    if (still || !ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(t * speed + seed) * 0.16;
    ref.current.rotation.z = rotation[2] + Math.sin(t * speed * 0.6 + seed) * 0.12;
  });
  return (
    <RoundedBox ref={ref} args={scale} radius={0.07} smoothness={5} position={position} rotation={rotation}>
      <meshPhysicalMaterial
        transmission={1}
        thickness={0.6}
        roughness={0.14}
        ior={1.42}
        color={color}
        transparent
        opacity={0.92}
        envMapIntensity={1.3}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </RoundedBox>
  );
}

function Mark({ theme, still }: { theme: Theme; still: boolean }) {
  const group = useRef<Group>(null);
  const tile = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    // pointer parallax: the whole cluster leans toward the cursor
    const px = state.pointer.x;
    const py = state.pointer.y;
    const targetY = still ? 0.35 : px * 0.42 + 0.3;
    const targetX = still ? -0.12 : -py * 0.26 - 0.08;
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, targetY, 2.4, delta);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, targetX, 2.4, delta);

    if (still) return;
    const t = state.clock.elapsedTime;
    group.current.position.y = Math.sin(t * 0.45) * 0.12;
    if (tile.current) tile.current.rotation.z = Math.sin(t * 0.3) * 0.04;
    if (ring.current) ring.current.rotation.z = t * 0.22;
  });

  const dark = theme === "dark";

  return (
    <group ref={group} rotation={[-0.08, 0.3, 0]}>
      {/* the PX tile, the one true glass object */}
      <RoundedBox ref={tile} args={[2.55, 2.55, 0.46]} radius={0.52} smoothness={9} position={[-0.72, 0, 0]}>
        {/* Physical transmission, not the FBO transmission material. The
            latter refracts whatever is rendered behind it, and behind this
            canvas there is nothing — it resolved to a black slab. This
            refracts the environment instead, which is exactly the brand
            light rig, and costs a fraction as much. */}
        <meshPhysicalMaterial
          transmission={1}
          thickness={1.15}
          roughness={0.07}
          ior={1.5}
          color={dark ? "#d9ccff" : "#ffffff"}
          attenuationColor={dark ? "#7c3aed" : "#b9a6ff"}
          attenuationDistance={3.4}
          iridescence={0.6}
          iridescenceIOR={1.35}
          iridescenceThicknessRange={[120, 480]}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={dark ? 2.1 : 1.7}
          transparent
        />
      </RoundedBox>

      {/* the ring that reads as the O */}
      <mesh ref={ring} position={[1.52, 0, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.76, 0.21, 40, 110]} />
        <meshPhysicalMaterial
          color={dark ? "#8b6bff" : "#6248E8"}
          metalness={0.1}
          roughness={0.12}
          transmission={0.55}
          thickness={1.1}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.06}
          envMapIntensity={dark ? 1.8 : 1.3}
        />
      </mesh>

      <Shard position={[-2.9, 1.5, -1.3]} rotation={[0.4, 0.3, -0.25]} scale={[0.95, 0.95, 0.12]} color="#18bccf" speed={0.7} still={still} />
      <Shard position={[2.5, -1.75, -1.1]} rotation={[-0.3, 0.2, 0.4]} scale={[1.25, 0.72, 0.12]} color="#C13BD2" speed={0.55} still={still} />
      <Shard position={[-2.1, -1.95, 0.7]} rotation={[0.2, -0.4, 0.15]} scale={[0.66, 0.66, 0.1]} color="#5B2BE8" speed={0.85} still={still} />
      <Shard position={[2.95, 1.85, -0.4]} rotation={[-0.2, -0.3, -0.5]} scale={[0.52, 0.52, 0.1]} color="#ffffff" speed={0.65} still={still} />
    </group>
  );
}

function Rig({ theme }: { theme: Theme }) {
  const dark = theme === "dark";
  return (
    <Environment resolution={256} frames={1}>
      {/* key: a broad soft panel behind, which is what gives glass its body */}
      <Lightformer
        form="rect"
        intensity={dark ? 1.8 : 3.4}
        color="#ffffff"
        position={[0, 3.5, -5]}
        scale={[14, 7, 1]}
      />
      {/* brand rims, left cool and right warm, so edges pick up both */}
      <Lightformer form="circle" intensity={dark ? 5 : 3} color="#7c3aed" position={[-5.5, 1.2, -1.5]} scale={6} />
      <Lightformer form="circle" intensity={dark ? 4.4 : 2.6} color="#18bccf" position={[5.5, -2, -1]} scale={6} />
      <Lightformer form="rect" intensity={dark ? 3.6 : 2.2} color="#C13BD2" position={[3.2, 3.2, 2]} scale={[5, 5, 1]} />
      {/* a pinpoint spec so there is always one bright catch on the bevel */}
      <Lightformer form="circle" intensity={dark ? 6 : 7} color="#ffffff" position={[-2.4, 3.4, 3.4]} scale={1.6} />
    </Environment>
  );
}

export default function GlassScene() {
  const theme = useTheme();
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setStill(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // stop drawing once the hero scrolls away
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => setVisible(entries[0]?.isIntersecting ?? true), {
      rootMargin: "120px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} className="gscene" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 7.2], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={still ? "demand" : visible ? "always" : "never"}
      >
        <Mark theme={theme} still={still} />
        <Rig theme={theme} />
      </Canvas>
    </div>
  );
}
