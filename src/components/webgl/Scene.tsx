"use client";

import { Canvas } from "@react-three/fiber";
import { Particles } from "./Particles";
import { Float, PerspectiveCamera } from "@react-three/drei";

export function Scene() {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 bg-space-black pointer-events-none">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={45} />
        <color attach="background" args={["#050816"]} />
        <ambientLight intensity={0.2} />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <Particles />
        </Float>
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-space-black" />
    </div>
  );
}
