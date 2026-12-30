import type { Metadata } from 'next';

const title = 'Projetos | Arthur Moreira Ramos';
const description =
  'Projetos de Arthur Moreira Ramos com React.js, Next.js, TypeScript, Node.js e PostgreSQL: marketplaces, plataformas SaaS, dashboards e aplicativos mobile.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/projetos' },
  openGraph: {
    title,
    description,
    url: '/projetos',
    locale: 'pt_BR',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: { card: 'summary', title, description, images: ['/logo.png'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
