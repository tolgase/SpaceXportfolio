"use client";

import { Points, PointMaterial } from "@react-three/drei";
import { Canvas, type PointsProps, useFrame } from "@react-three/fiber";
import * as random from "maath/random";
import { useState, useRef, Suspense } from "react";
import type { Points as PointsType } from "three";

import { useReducedMotion } from "@/lib/use-reduced-motion";

export const StarBackground = (props: PointsProps) => {
  const ref = useRef<PointsType | null>(null);
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(5000), { radius: 1.2 })
  );
  // This rotation is a react-three-fiber render-loop effect, so neither the
  // sitewide CSS prefers-reduced-motion rule (globals.css) nor the
  // framer-motion MotionConfig provider (lib/motion-provider.tsx) can reach
  // it — without this, the starfield kept spinning at full speed for
  // visitors who have that OS setting on.
  const reducedMotion = useReducedMotion();

  useFrame((_state, delta) => {
    if (ref.current && !reducedMotion) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points
        ref={ref}
        stride={3}
        positions={new Float32Array(sphere)}
        frustumCulled
        {...props}
      >
        <PointMaterial
          transparent
          color="#fff"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

export const StarsCanvas = () => {
  // The starfield's own rotation already stops once the OS has
  // "prefers-reduced-motion: reduce" set (see the useFrame guard above),
  // but react-three-fiber's default frameloop="always" still re-renders
  // this full-viewport WebGL canvas on every animation frame regardless —
  // continuous GPU/CPU work for a scene that never actually changes in
  // that state. Switching to frameloop="demand" renders it once and then
  // sits idle, since nothing here ever calls invalidate() to request
  // another frame.
  const reducedMotion = useReducedMotion();

  return (
    <div className="w-full h-auto fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        frameloop={reducedMotion ? "demand" : "always"}
      >
        <Suspense fallback={null}>
          <StarBackground />
        </Suspense>
      </Canvas>
    </div>
  );
};
