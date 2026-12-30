import {
  breakpoints,
  categories,
  fontSizes,
  layout,
  media,
  onDark,
  palette,
  shadows,
} from './tokens';

const shared = {
  breakpoints,
  media,
  fontSizes,
  categories,
  onDark,
  shadows,
  ...layout,
};

const lightColors = {
  ...palette,
  bgPrimary1: '#48cae426',
  bgPrimary2: '#90e0ef26',
  bgSecondary1: '#fb6f9226',
  bgSecondary2: '#ff8fab26',

  title: '#333',
  accentText: '#0a7f98',
  subtitle: '#555',
  text: '#666',
  textGradientEnd: '#777',

  btnPrimaryBg: '#333',
  btnPrimaryText: '#fff',
  btnPrimaryShadow: 'rgba(0, 0, 0, 0.12)',

  cardBg: 'rgba(255, 255, 255, 0.7)',
  inputBg: '#ffffff',
  inputBorder: '#8a8f98',
  btnSecondaryBg: 'rgba(255, 255, 255, 0.6)',
  btnSecondaryText: '#333',
  btnSecondaryBorder: 'rgba(0, 0, 0, 0.08)',

  navbarBg: 'rgba(255, 255, 255, 0.52)',
  navbarBorder: 'rgba(255, 255, 255, 0.75)',
  navbarShadow: 'rgba(0, 0, 0, 0.06)',
  navbarGlassHighlight: 'rgba(255, 255, 255, 0.85)',
  navbarGlassShadow:
    '0 10px 36px rgba(0, 0, 0, 0.06), inset 0 1px 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.03)',
  orb: '#1e1e23',
  brandInk: '#0B1220',
  brandDot: '#0A7F98',
  navbarLinkActive: 'rgba(26, 26, 26, 1)',
  navbarLinkInactive: 'rgba(26, 26, 26, 0.55)',
  navbarLinkBgActive: 'rgba(26, 26, 26, 0.07)',
  surfaceSubtle: 'rgba(26, 26, 26, 0.04)',
  navbarCtaBg: '#90e0ef',
  navbarCtaText: '#333',

  dropdownBg: 'rgba(255, 255, 255, 0.82)',
  glassSolid: 'rgba(255, 255, 255, 0.96)',

  footerBg: '#1a1a1f',
  footerText: 'rgba(255, 255, 255, 0.65)',
  footerHeading: '#ffffff',
  footerLink: 'rgba(255, 255, 255, 0.75)',
  footerBorder: 'rgba(255, 255, 255, 0.08)',
  footerIcon: 'rgba(255, 255, 255, 0.6)',
  companyMestres: '#077a56',
  companyCodotech: '#c24f00',
  focusRing: '#0a7f98',
};

/** O contrato de cores nasce do tema claro; o escuro precisa ter as mesmas. */
type ThemeColors = Record<keyof typeof lightColors, string>;

const darkColors: ThemeColors = {
  ...palette,
  bgPrimary1: '#1a1a1f',
  bgPrimary2: '#1e1e24',
  bgSecondary1: '#1a1a1f',
  bgSecondary2: '#1e1e24',

  title: '#f0f0f2',
  accentText: '#48cae4',
  subtitle: '#adadb5',
  text: '#9c9ca6',
  textGradientEnd: '#6a6a72',

  btnPrimaryBg: '#f0f0f2',
  btnPrimaryText: '#111',
  btnPrimaryShadow: 'rgba(0, 0, 0, 0.3)',

  cardBg: '#24242b',
  inputBg: '#1a1a1f',
  inputBorder: '#74747e',
  btnSecondaryBg: 'rgba(255, 255, 255, 0.06)',
  btnSecondaryText: '#d0d0d4',
  btnSecondaryBorder: 'rgba(255, 255, 255, 0.1)',

  navbarBg: 'rgba(18, 18, 24, 0.42)',
  navbarBorder: 'rgba(255, 255, 255, 0.12)',
  navbarShadow: 'rgba(0, 0, 0, 0.35)',
  navbarGlassHighlight: 'rgba(255, 255, 255, 0.16)',
  navbarGlassShadow:
    '0 12px 40px rgba(0, 0, 0, 0.42), inset 0 1px 1px 0 rgba(255, 255, 255, 0.18), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.3)',
  orb: '#dcf0f5',
  brandInk: '#FFFFFF',
  brandDot: '#48CAE4',
  navbarLinkActive: 'rgba(255, 255, 255, 0.98)',
  navbarLinkInactive: 'rgba(255, 255, 255, 0.5)',
  navbarLinkBgActive: 'rgba(255, 255, 255, 0.09)',
  surfaceSubtle: 'rgba(255, 255, 255, 0.05)',
  navbarCtaBg: '#48cae4',
  navbarCtaText: '#0a0a0b',

  dropdownBg: 'rgba(22, 22, 30, 0.78)',
  glassSolid: 'rgba(20, 20, 27, 0.97)',

  footerBg: '#111114',
  footerText: 'rgba(255, 255, 255, 0.6)',
  footerHeading: '#e0e0e4',
  footerLink: 'rgba(255, 255, 255, 0.72)',
  footerBorder: 'rgba(255, 255, 255, 0.06)',
  footerIcon: 'rgba(255, 255, 255, 0.55)',
  companyMestres: '#21ffb5',
  companyCodotech: '#ff8533',
  focusRing: '#48cae4',
};

export const lightTheme = {
  mode: 'light' as 'light' | 'dark',
  colors: lightColors as ThemeColors,
  ...shared,
};

export type AppTheme = typeof lightTheme;

export const darkTheme: AppTheme = {
  mode: 'dark',
  colors: darkColors,
  ...shared,
};
