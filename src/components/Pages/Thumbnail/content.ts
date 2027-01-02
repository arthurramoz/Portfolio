import type { CSSProperties } from 'react';

type Position = Pick<CSSProperties, 'top' | 'right' | 'bottom' | 'left'>;

interface Screen {
  src: string;
  alt: string;
  width: number;
  height: number;
  position: Position;
  rotation: number;
}

export const TAGS = [
  'React',
  'Next.js',
  'TypeScript',
  'Styled-Components',
  'Framer Motion',
  'Responsive Design',
];

export const SCREENS: Screen[] = [
  {
    src: '/projects/queimando-bacon/1.webp',
    alt: 'Queimando o Bacon',
    width: 280,
    height: 175,
    position: { top: '6%', left: '4%' },
    rotation: -6,
  },
  {
    src: '/projects/certeza-seller/2.png',
    alt: 'Certeza Seller',
    width: 260,
    height: 160,
    position: { top: '8%', right: '5%' },
    rotation: 5,
  },
  {
    src: '/projects/celina-linhares/1.webp',
    alt: 'Celina Linhares',
    width: 240,
    height: 150,
    position: { top: '38%', left: '2%' },
    rotation: -4,
  },
  {
    src: '/projects/elementa/7.webp',
    alt: 'Elementa',
    width: 250,
    height: 155,
    position: { top: '35%', right: '3%' },
    rotation: 4,
  },
  {
    src: '/projects/certeza-cliente/2.png',
    alt: 'Certeza Cliente, busca',
    width: 270,
    height: 168,
    position: { bottom: '8%', left: '6%' },
    rotation: -3,
  },
  {
    src: '/projects/certeza-cliente/1.png',
    alt: 'Certeza Cliente',
    width: 260,
    height: 162,
    position: { bottom: '6%', right: '4%' },
    rotation: 6,
  },
  {
    src: '/projects/certeza-master/1.webp',
    alt: 'Certeza Master',
    width: 200,
    height: 125,
    position: { top: '12%', left: '30%' },
    rotation: -2,
  },
  {
    src: '/projects/certeza-expert/1.webp',
    alt: 'Certeza Expert',
    width: 200,
    height: 125,
    position: { bottom: '14%', right: '28%' },
    rotation: 3,
  },
];
