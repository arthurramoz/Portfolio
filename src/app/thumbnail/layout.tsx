import type { PropsWithChildren } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Arthur Moreira Ramos | Portfolio Thumbnail',
  description:
    'Portfolio thumbnail of Arthur Moreira Ramos, Front-End Developer working with React.js, Next.js and TypeScript.',
  robots: { index: false, follow: false },
};

const ThumbnailLayout = ({ children }: PropsWithChildren) => children;

export default ThumbnailLayout;
