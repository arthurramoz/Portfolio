import type { Metadata } from 'next';

const title = 'Competências técnicas | Arthur Moreira Ramos';
const description =
  'Tecnologias usadas por Arthur Moreira Ramos no desenvolvimento Front-End e Full Stack: React.js, Next.js, TypeScript, JavaScript, Node.js e PostgreSQL.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/skills' },
  openGraph: {
    title,
    description,
    url: '/skills',
    locale: 'pt_BR',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: { card: 'summary', title, description, images: ['/logo.png'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
