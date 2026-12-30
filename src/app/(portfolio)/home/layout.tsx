import type { Metadata } from 'next';

const title =
  'Arthur Moreira Ramos | Desenvolvedor Front-End | React.js, Next.js e TypeScript';
const description =
  'Arthur Moreira Ramos, Desenvolvedor Front-End com React.js, Next.js e TypeScript e experiência Full Stack com Node.js, PostgreSQL, APIs REST e produtos SaaS.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/home' },
  openGraph: {
    title,
    description,
    url: '/home',
    locale: 'pt_BR',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: { card: 'summary', title, description, images: ['/logo.png'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
