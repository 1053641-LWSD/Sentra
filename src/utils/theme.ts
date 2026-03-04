// src/utils/theme.ts
export const Colors = {
  primary: '#7C3AED',      // Purple
  primaryLight: '#A78BFA',
  secondary: '#EC4899',    // Pink
  background: '#0F0F1A',
  surface: '#1a1a2e',
  surfaceLight: '#252540',
  card: '#1E1E35',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  textLight: '#CBD5E1',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  dangerDark: '#B91C1C',
  border: '#334155',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0,0,0,0.6)',
};

export const Typography = {
  h1: {fontSize: 28, fontWeight: '700' as const, color: Colors.text},
  h2: {fontSize: 22, fontWeight: '700' as const, color: Colors.text},
  h3: {fontSize: 18, fontWeight: '600' as const, color: Colors.text},
  body: {fontSize: 15, fontWeight: '400' as const, color: Colors.text},
  caption: {fontSize: 12, fontWeight: '400' as const, color: Colors.textMuted},
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};
