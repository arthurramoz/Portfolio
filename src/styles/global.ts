'use client';

import { createGlobalStyle } from 'styled-components';
import { liteMedia } from './lite';

export const GlobalStyle = createGlobalStyle`
  *, *::after, *::before {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  * {
    scroll-behavior: smooth;
  }

  button {
    cursor: pointer;
  }

  html {
    color-scheme: ${({ theme }) => theme.mode};
    -webkit-tap-highlight-color: transparent;
  }

  a, button, [role='button'], [role='switch'], input, textarea, select, label {
    touch-action: manipulation;
  }

  /* Âncoras e o link de pular conteúdo não ficam sob a navbar fixa */
  section[id], main[id] {
    scroll-margin-top: 112px;
  }

  /* Cursor customizado so existe com mouse em tela larga */
  @media (hover: hover) and (pointer: fine) and (min-width: 1025px) {
    html.modern-cursor, html.modern-cursor body {
      cursor: none;
    }

    html.modern-cursor * {
      cursor: none !important;
    }
  }

  /* Modo leve: blur de fundo custa caro na GPU do celular */
  ${liteMedia} {
    *, *::before, *::after {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
  }

  body {
    min-height: 100vh;
    text-rendering: optimizeLegibility;
    background: linear-gradient(
      135deg,
      ${({ theme }) => theme.colors.bgPrimary1} 0%,
      ${({ theme }) => theme.colors.bgPrimary2} 40%,
      ${({ theme }) => theme.colors.bgSecondary2} 70%,
      ${({ theme }) => theme.colors.bgSecondary1} 100%
    );
    color: ${({ theme }) => theme.colors.title};
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  /*
   * O contorno padrão sai e o foco vira um anel com as cores do tema. O outline
   * transparente só aparece no modo de alto contraste do sistema, que ignora
   * box-shadow. O seletor repetido vence a sombra própria de cada componente.
   */
  :focus:focus {
    outline: 2px solid transparent;
  }

  :focus-visible:focus-visible {
    box-shadow:
      0 0 0 2px ${({ theme }) => theme.colors.glassSolid},
      0 0 0 5px ${({ theme }) => theme.colors.focusRing};
  }

  input:focus-visible:focus-visible,
  textarea:focus-visible:focus-visible {
    border-color: ${({ theme }) => theme.colors.focusRing};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.focusRing};
  }

  main:focus-visible:focus-visible,
  [role='dialog']:focus-visible:focus-visible {
    box-shadow: none;
  }

  h1, h2, h3 {
    text-wrap: balance;
  }

  input, textarea, button {
    font-family: inherit;
  }

  ${({ theme }) => theme.media.mobile} {
    main :is(h1, h2, h3, p, a) { overflow-wrap: anywhere; }
    main :is(input, textarea, select) { font-size: ${({ theme }) =>
      theme.fontSizes.body}; }
    main img { max-width: 100%; }
  }

  html.a11y-large-text {
    font-size: 120%;
  }

  html.a11y-reduce-motion *,
  html.a11y-reduce-motion *::before,
  html.a11y-reduce-motion *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
`;
