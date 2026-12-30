import type { Metadata } from 'next';

const title = 'Cursos e certificações | Arthur Moreira Ramos';
const description =
  'Cursos e certificações de Arthur Moreira Ramos em desenvolvimento web e tecnologia.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/cursos' },
  openGraph: {
    title,
    description,
    url: '/cursos',
    locale: 'pt_BR',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: { card: 'summary', title, description, images: ['/logo.png'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
