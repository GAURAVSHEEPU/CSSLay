'use client';

import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { Tilt3DConfig } from '@/types';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  config?: Partial<Tilt3DConfig>;
}

const DEFAULT_TILT: Tilt3DConfig = {
  maxTiltDeg: 12,
  perspectivePx: 1000,
  scaleOnHover: 1.03,
  glareOpacity: 0.18,
  springStiffness: 260,
  springDamping: 22,
};

export function Tilt3DCard({
  children,
  className = '',
  config,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const merged = { ...DEFAULT_TILT, ...config };

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: merged.springStiffness,
    damping: merged.springDamping,
  });
  const smoothY = useSpring(mouseY, {
    stiffness: merged.springStiffness,
    damping: merged.springDamping,
  });

  const rotateX = useTransform(
    smoothY,
    [-0.5, 0.5],
    [merged.maxTiltDeg, -merged.maxTiltDeg]
  );
  const rotateY = useTransform(
    smoothX,
    [-0.5, 0.5],
    [-merged.maxTiltDeg, merged.maxTiltDeg]
  );

  const glareX = useTransform(smoothX, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], [0, 100]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 85, 0, ${merged.glareOpacity}), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: merged.perspectivePx }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: merged.scaleOnHover }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className={`relative h-full overflow-hidden ${className}`}
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: glareBackground,
          }}
        />
        <div
          style={{ transform: 'translateZ(20px)' }}
          className="relative z-20 h-full"
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
