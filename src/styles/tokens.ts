import type { ProjectTone } from '@/types/project';

export const breakpoints = {
  sm: '480px',
  mobile: '640px',
  md: '768px',
  tablet: '900px',
  lg: '1024px',
  xl: '1440px',
} as const;

export const media = {
  sm: `@media (max-width: ${breakpoints.sm})`,
  mobile: `@media (max-width: ${breakpoints.mobile})`,
  md: `@media (max-width: ${breakpoints.md})`,
  tablet: `@media (max-width: ${breakpoints.tablet})`,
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
  heroName: 'min(11.5vw, 21svh)',
  heroNameCompact: 'min(18vw, 13svh)',
  gallery: 'clamp(2.4rem, 4.7vw, 5rem)',
  galleryCompact: 'min(13vw, 8svh)',
  scene: 'clamp(3rem, 9vw, 8.5rem)',
  journey: 'min(9vw, 15svh)',
  journeyCompact: '14.5vw',
  year: 'clamp(2.5rem, 4.6vw, 4.25rem)',
  row: 'clamp(1.5rem, 3.4vw, 3rem)',
  overlay: 'clamp(2.5rem, 5.2vw, 5rem)',
  channel: 'clamp(1.25rem, 2.3vw, 2rem)',
  menu: 'min(13vw, 9svh)',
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
  github: ['#48cae44d', '#48cae48c', '#48cae4cc', palette.primary1],
} as const;

export const projectTones: Record<
  ProjectTone,
  { background: string; text: string }
> = {
  navy: { background: '#14213d', text: palette.white },
  sky: { background: palette.primary2, text: palette.ink },
  peach: { background: '#ffc7a3', text: palette.ink },
  red: { background: '#d71920', text: palette.white },
  sage: { background: '#b9d3c4', text: palette.ink },
  lilac: { background: '#cdb8ff', text: palette.ink },
};

export const onDark = {
  scene: '#1a1a1f',
  raised: '#24242b',
  soft: '#adadb5',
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
  gutter: 'max(clamp(20px, 4vw, 64px), calc(50% - 680px))',
} as const;
