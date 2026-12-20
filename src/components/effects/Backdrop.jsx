import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Three.js dust field (replaces the old canvas-2D one).               */
/*   - three layers of drifting, twinkling additive specks in depth.    */
/*  Colours follow the active palette; honours prefers-reduced-motion.  */
/*  Client-only mount so the SSR prerender stays plain HTML.            */
/* ------------------------------------------------------------------ */

const cssColor = (value, fallback) =>
  value ? new THREE.Color(`hsl(${value.replace(/\s+/g, ", ")})`) : new THREE.Color(fallback);

const readPalette = () => {
  const rootStyle = getComputedStyle(document.documentElement);
  return {
    primary: cssColor(rootStyle.getPropertyValue("--primary").trim(), "#ffffff"),
    accent: cssColor(rootStyle.getPropertyValue("--accent").trim(), "#888888"),
  };
};

const Dust = ({ palette, pointer, reduced }) => {
  const group = useRef();
  const mats = useRef([]);

  const layers = useMemo(
    () =>
      [
        { count: 180, spread: [24, 14, 8], z: -3, size: 0.055, opacity: 0.45 },
        { count: 420, spread: [22, 13, 9], z: -4, size: 0.045, opacity: 0.35 },
        { count: 700, spread: [20, 12, 10], z: -5, size: 0.035, opacity: 0.25 },
      ].map(({ count, spread, z, size, opacity }) => {
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          positions[i * 3] = (Math.random() - 0.5) * spread[0];
          positions[i * 3 + 1] = (Math.random() - 0.5) * spread[1];
          positions[i * 3 + 2] = (Math.random() - 0.5) * spread[2] + z;
        }
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        return { geometry, size, opacity };
      }),
    []
  );

  useEffect(() => () => layers.forEach((l) => l.geometry.dispose()), [layers]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = reduced ? 0 : Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    g.rotation.y += dt * 0.012;
    g.rotation.x = pointer.current.y * 0.05;
    g.position.x = pointer.current.x * -0.4;
    g.position.y = pointer.current.y * -0.25;
    mats.current.forEach((m, i) => {
      if (m) m.opacity = layers[i].opacity * (reduced ? 1 : 0.7 + 0.3 * Math.sin(t * 0.9 + i * 2.1));
    });
  });

  return (
    <group ref={group}>
      {layers.map((l, i) => (
        <points key={i} geometry={l.geometry} frustumCulled={false}>
          <pointsMaterial
            ref={(m) => (mats.current[i] = m)}
            color={i === 0 ? palette.accent : palette.primary}
            size={l.size}
            sizeAttenuation
            transparent
            opacity={l.opacity}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      ))}
    </group>
  );
};

export const Backdrop = () => {
  const [mounted, setMounted] = useState(false);
  const [palette, setPalette] = useState(null);
  const pointer = useRef({ x: 0, y: 0 });
  const reduced = useRef(false);

  useEffect(() => {
    setMounted(true);
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const refresh = () => setPalette(readPalette());
    refresh();
    const obs = new MutationObserver(refresh);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
    return () => obs.disconnect();
  }, [mounted]);

  if (!mounted || !palette) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-80" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 9], fov: 50 }}
      >
        <Dust palette={palette} pointer={pointer} reduced={reduced.current} />
      </Canvas>
    </div>
  );
};
