export interface CsslayThemeTokens {
  colors: {
    background: '#F5F3EE';
    secondaryBackground: '#FFFFFF';
    surfaceElevated: '#EAE6DF';
    obsidian: '#111111';
    accent: '#FF5500';
    accentHover: '#FF6B1A';
    accentGlow: 'rgba(255, 85, 0, 0.35)';
    primaryText: '#111111';
    secondaryText: '#5C5C5C';
    borderSubtle: 'rgba(17, 17, 17, 0.09)';
    borderAccent: 'rgba(255, 85, 0, 0.45)';
  };
  typography: {
    displayFont: string;
    bodyFont: string;
    monoFont: string;
  };
  radii: {
    card: string;
    pill: string;
    control: string;
  };
}

export const CSSLAY_THEME: CsslayThemeTokens = {
  colors: {
    background: '#F5F3EE',
    secondaryBackground: '#FFFFFF',
    surfaceElevated: '#EAE6DF',
    obsidian: '#111111',
    accent: '#FF5500',
    accentHover: '#FF6B1A',
    accentGlow: 'rgba(255, 85, 0, 0.35)',
    primaryText: '#111111',
    secondaryText: '#5C5C5C',
    borderSubtle: 'rgba(17, 17, 17, 0.09)',
    borderAccent: 'rgba(255, 85, 0, 0.45)',
  },
  typography: {
    displayFont: 'var(--font-space-grotesk), system-ui, sans-serif',
    bodyFont: 'var(--font-inter), system-ui, sans-serif',
    monoFont: 'var(--font-jetbrains-mono), monospace',
  },
  radii: {
    card: '1.5rem',
    pill: '9999px',
    control: '0.625rem',
  },
};
