'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Torus } from '@react-three/drei';
import * as THREE from 'three';

function SculptedTorusMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.55 + state.pointer.y * 0.35,
        0.06
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.25 + state.pointer.x * 0.5,
        0.06
      );
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = -t * 0.55;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.7}>
        {/* Glossy Obsidian Torus */}
        <Torus args={[1.45, 0.48, 48, 120]}>
          <meshStandardMaterial
            color="#111111"
            emissive="#FF4400"
            emissiveIntensity={0.42}
            metalness={0.95}
            roughness={0.1}
          />
        </Torus>

        {/* Glowing Fiery Orange Rim */}
        <Torus ref={haloRef} args={[2.05, 0.028, 20, 120]} rotation={[0.4, 0.2, 0]}>
          <meshStandardMaterial
            color="#FF5500"
            emissive="#FF5500"
            emissiveIntensity={2.4}
          />
        </Torus>
      </Float>
    </group>
  );
}

export default function SculptedTorusCanvas() {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 4, 4]} intensity={3.2} color="#FF5500" />
        <pointLight position={[-4, -4, 3]} intensity={1.8} color="#FF9E66" />
        <SculptedTorusMesh />
      </Canvas>
    </div>
  );
}
