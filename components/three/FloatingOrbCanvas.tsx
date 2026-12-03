'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function GlowingOrb({ distort = 0.35 }: { distort?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.35 + state.pointer.x * 0.4;
      meshRef.current.rotation.x = state.pointer.y * 0.3;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={1.7}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#111111"
          emissive="#FF5500"
          emissiveIntensity={0.85}
          roughness={0.1}
          metalness={0.92}
          distort={distort}
          speed={2.2}
        />
      </mesh>
      <Sparkles
        count={28}
        scale={4.5}
        size={1.8}
        speed={0.35}
        color="#FF8C42"
        opacity={0.7}
      />
    </Float>
  );
}

export default function FloatingOrbCanvas({
  distort = 0.35,
}: {
  distort?: number;
}) {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.55} />
        <pointLight position={[4, 4, 4]} intensity={3.2} color="#FF5500" />
        <pointLight position={[-4, -3, 2]} intensity={1.6} color="#ffffff" />
        <GlowingOrb distort={distort} />
      </Canvas>
    </div>
  );
}
