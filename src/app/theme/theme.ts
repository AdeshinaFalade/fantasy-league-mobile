export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  bodyLarge: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodyMedium: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  bodySmall: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  button: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16,
  },
};

export const lightTheme = {
  dark: false,
  colors: {
    primary: '#4f46e5', // Indigo
    primaryLight: '#e0e7ff',
    background: '#f8fafc', // Slate 50
    surface: '#ffffff',
    text: '#0f172a', // Slate 900
    textSecondary: '#475569', // Slate 600
    textMuted: '#94a3b8', // Slate 400
    border: '#e2e8f0', // Slate 200
    error: '#ef4444', // Red 500
    success: '#22c55e', // Green 500
    warning: '#f59e0b', // Amber 500
    card: '#ffffff',
    notification: '#ef4444',
  },
  spacing,
  typography,
};

export const darkTheme = {
  dark: true,
  colors: {
    primary: '#6366f1', // Indigo Lightened
    primaryLight: '#1e1b4b',
    background: '#0f172a', // Slate 900
    surface: '#1e293b', // Slate 800
    text: '#f8fafc', // Slate 50
    textSecondary: '#94a3b8', // Slate 400
    textMuted: '#64748b', // Slate 500
    border: '#334155', // Slate 700
    error: '#f87171', // Red 400
    success: '#4ade80', // Green 400
    warning: '#fbbf24', // Amber 400
    card: '#1e293b',
    notification: '#f87171',
  },
  spacing,
  typography,
};

export type AppTheme = typeof lightTheme;
export type AppColors = typeof lightTheme.colors;
