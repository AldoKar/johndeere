"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

/* ─── 3D Mower Model ─── */
type MowerModelProps = {
  scale: number;
};

function MowerModel({ scale }: MowerModelProps) {
  const { scene } = useGLTF("/podadora.glb");
  const groupRef = useRef<THREE.Group>(null);

  // Constant rotation loop
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.3; // Gentle constant spin
  });

  return (
    <group ref={groupRef} scale={scale} position={[0, 0, 0]}>
      <primitive object={scene} />
    </group>
  );
}

/* ─── Loading State ─── */
function Loader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center z-10">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-jd-black/20 border-t-jd-black rounded-full animate-spin" />
        <span className="text-jd-black/40 font-semibold text-[0.65rem] tracking-[0.25em] uppercase">
          Cargando modelo 3D
        </span>
      </div>
    </div>
  );
}

/* ─── Canvas Component ─── */
type MowerCanvasProps = {
  modelScale?: number;
};

export default function MowerCanvas({ modelScale = 0.001 }: MowerCanvasProps) {
  return (
    <div className="relative w-full h-full cursor-grab active:cursor-grabbing">
      <Suspense fallback={<Loader />}>
        <Canvas
          camera={{ position: [0, 1.5, 5], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
        >
          {/* Ambient fill light */}
          <ambientLight intensity={0.3} />

          {/* Key light */}
          <directionalLight
            position={[5, 8, 5]}
            intensity={1.2}
            color="#ffffff"
          />

          {/* Green-tinted fill from the left */}
          <directionalLight
            position={[-4, 3, -2]}
            intensity={0.35}
            color="#6aaa5c"
          />

          {/* Top spot */}
          <spotLight
            position={[0, 10, 0]}
            intensity={0.5}
            angle={0.5}
            penumbra={1}
            color="#ffffff"
          />

          {/* Rim light from behind */}
          <pointLight position={[0, 3, -5]} intensity={0.4} color="#ffffff" />

          <Environment background={false} environmentIntensity={0.5}>
            <ambientLight intensity={0.8} />
          </Environment>

          <MowerModel scale={modelScale} />

          <ContactShadows
            position={[0, -1.2, 0]}
            opacity={0.25}
            scale={10}
            blur={2.5}
            far={4}
            color="#000000"
          />
        </Canvas>
      </Suspense>
    </div>
  );
}

// Preload the model
useGLTF.preload("/podadora.glb");
