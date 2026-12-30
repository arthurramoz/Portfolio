import type { Metadata } from 'next';

const title = 'Estudos de caso | Arthur Moreira Ramos';
const description =
  'Problemas, soluções e resultados de projetos Front-End e Full Stack desenvolvidos por Arthur Moreira Ramos.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/cases' },
  openGraph: {
    title,
    description,
    url: '/cases',
    locale: 'pt_BR',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: { card: 'summary', title, description, images: ['/logo.png'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
