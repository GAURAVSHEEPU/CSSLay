'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, MeshDistortMaterial, Torus } from '@react-three/drei';
import * as THREE from 'three';

function EnergyRings() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const { x, y } = state.pointer;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        x * 0.45 + t * 0.12,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -y * 0.3,
        0.05
      );
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.48;
      ring1Ref.current.rotation.x = Math.sin(t * 0.5) * 0.35 + 0.6;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.38;
      ring2Ref.current.rotation.y = Math.cos(t * 0.4) * 0.4 + 0.4;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.32;
      ring3Ref.current.rotation.z = Math.sin(t * 0.3) * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={0.9}>
        {/* Glossy Obsidian Core */}
        <mesh scale={1.38}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#111111"
            emissive="#FF5500"
            emissiveIntensity={0.38}
            roughness={0.12}
            metalness={0.92}
            distort={0.28}
            speed={2.4}
          />
        </mesh>

        {/* Inner Wireframe Layout Cage */}
        <mesh scale={1.74}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#FF5500"
            emissive="#FF5500"
            emissiveIntensity={0.55}
            wireframe
            transparent
            opacity={0.32}
          />
        </mesh>
      </Float>

      {/* Fiery Orange Energy Ribbons */}
      <Torus
        ref={ring1Ref}
        args={[2.35, 0.05, 24, 120]}
        rotation={[Math.PI / 3, 0.2, 0]}
      >
        <meshStandardMaterial
          color="#FF5500"
          emissive="#FF5500"
          emissiveIntensity={2.1}
          roughness={0.18}
          metalness={0.85}
        />
      </Torus>

      <Torus
        ref={ring2Ref}
        args={[2.75, 0.028, 20, 120]}
        rotation={[-Math.PI / 4, 0.5, 0]}
      >
        <meshStandardMaterial
          color="#FF8C42"
          emissive="#FF5500"
          emissiveIntensity={1.6}
          transparent
          opacity={0.85}
        />
      </Torus>

      <Torus
        ref={ring3Ref}
        args={[3.15, 0.018, 16, 120]}
        rotation={[Math.PI / 2.2, -0.4, 0]}
      >
        <meshStandardMaterial
          color="#111111"
          emissive="#FF5500"
          emissiveIntensity={0.85}
          transparent
          opacity={0.55}
        />
      </Torus>

      <OrbitingBlocks />

      <Sparkles
        count={65}
        scale={7}
        size={2.2}
        speed={0.4}
        color="#FF5500"
        opacity={0.7}
      />
    </group>
  );
}

function OrbitingBlocks() {
  const blocksRef = useRef<THREE.Group>(null);
  const positions = useMemo(
    () => [
      [2.6, 0.9, 0.4] as [number, number, number],
      [-2.4, -0.8, 0.8] as [number, number, number],
      [0.8, -2.1, -0.7] as [number, number, number],
      [-1.1, 2.2, -0.6] as [number, number, number],
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (blocksRef.current) {
      blocksRef.current.rotation.y = t * 0.25;
      blocksRef.current.rotation.z = Math.sin(t * 0.2) * 0.15;
    }
  });

  return (
    <group ref={blocksRef}>
      {positions.map((pos, i) => (
        <Float key={i} speed={2 + i * 0.4} floatIntensity={0.6}>
          <mesh position={pos} rotation={[i * 0.6, i * 0.4, 0]}>
            <boxGeometry args={[0.36, 0.24, 0.08]} />
            <meshStandardMaterial
              color="#111111"
              emissive="#FF5500"
              emissiveIntensity={0.65}
              metalness={0.85}
              roughness={0.18}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function HeroEnergyScene() {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[5, 5, 5]} intensity={2.8} color="#FF5500" />
        <pointLight position={[-5, -4, 3]} intensity={1.8} color="#FF9E66" />
        <directionalLight position={[0, 6, 4]} intensity={1.2} color="#ffffff" />
        <EnergyRings />
      </Canvas>
    </div>
  );
}
