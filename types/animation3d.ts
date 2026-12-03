export type Scene3DVariant =
  | 'hero-energy-ribbon'
  | 'floating-glass-orb'
  | 'sculpted-torus'
  | 'interactive-layout-cube';

export interface Tilt3DConfig {
  maxTiltDeg: number;
  perspectivePx: number;
  scaleOnHover: number;
  glareOpacity: number;
  springStiffness: number;
  springDamping: number;
}

export interface Motion3DState {
  scrollProgress: number;
  pointerX: number;
  pointerY: number;
  reducedMotion: boolean;
}

export type LandingSectionKind =
  | 'hero'
  | 'about-metrics'
  | 'features-3d-cards'
  | 'playground-showcase'
  | 'workflow-torus'
  | 'cta-banner';

export interface LandingMetric {
  value: string;
  label: string;
}

export interface FeatureCard3D {
  id: string;
  title: string;
  description: string;
  iconName: string;
  sceneVariant?: Scene3DVariant;
  tilt: Tilt3DConfig;
  targetRoute: string;
}

export interface ProcessStep {
  stepNumber: '01' | '02' | '03';
  title: string;
  description: string;
}

export interface LandingSectionConfig {
  id: string;
  kind: LandingSectionKind;
  eyebrow?: string;
  headline: string;
  accentWord?: string;
  subheadline?: string;
  sceneVariant?: Scene3DVariant;
}
