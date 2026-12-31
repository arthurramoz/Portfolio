export const breakpoints = {
  sm: '480px',
  mobile: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1440px',
} as const;

export const media = {
  sm: `@media (max-width: ${breakpoints.sm})`,
  mobile: `@media (max-width: ${breakpoints.mobile})`,
  md: `@media (max-width: ${breakpoints.md})`,
  lg: `@media (max-width: ${breakpoints.lg})`,
  xl: `@media (max-width: ${breakpoints.xl})`,
} as const;

export const fontSizes = {
  caption: '0.875rem',
  small: '0.9375rem',
  body: '1rem',
  lead: '1.125rem',
  h5: '1.25rem',
  h4: '1.5rem',
  h3: '2rem',
  h2: '2.5rem',
  h1: '3rem',
  display: '3.5rem',
  fluid: 'clamp(1.75rem, 8vw, 2.25rem)',
  watermark: 'clamp(6rem, 18vw, 16rem)',
} as const;

export const palette = {
  primary1: '#48cae4',
  primary2: '#90e0ef',
  secondary1: '#fb6f92',
  secondary2: '#ff8fab',
  white: '#ffffff',
  ink: '#0a0a0b',
  success: '#22c55e',
} as const;

export const categories = {
  project: {
    ecommerce: palette.secondary1,
    dashboard: palette.primary1,
    landing: '#10b981',
    saas: '#8b5cf6',
    other: '#f59e0b',
  },
  github: ['#9be9a8', '#40c463', '#30a14e', '#216e39'],
} as const;

export const onDark = {
  surface: '#111114',
  canvas: '#0b0b0f',
  title: palette.white,
  text: 'rgba(255, 255, 255, 0.8)',
  muted: 'rgba(255, 255, 255, 0.65)',
  border: 'rgba(255, 255, 255, 0.12)',
  subtle: 'rgba(255, 255, 255, 0.08)',
  scrim: 'rgba(0, 0, 0, 0.72)',
  overlay: 'rgba(10, 10, 14, 0.8)',
  shadow: 'rgba(0, 0, 0, 0.5)',
} as const;

export const shadows = {
  floating: '0 8px 32px rgba(0, 0, 0, 0.2)',
  dialog: '0 20px 60px rgba(0, 0, 0, 0.4)',
} as const;

export const layout = {
  max: '1440px',
  pagePadding: {
    default: '140px 40px 96px',
    lg: '120px 24px 64px',
    sm: '128px clamp(20px, 6vw, 32px) 72px',
  },
} as const;
