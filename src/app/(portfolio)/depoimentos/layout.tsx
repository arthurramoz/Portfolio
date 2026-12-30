import type { Metadata } from 'next';

const title = 'Depoimentos | Arthur Moreira Ramos';
const description = 'Recomendações sobre o trabalho de Arthur Moreira Ramos.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/depoimentos' },
  // Sem depoimentos publicados ainda: fora do índice até haver recomendações reais
  robots: { index: false, follow: true },
  openGraph: {
    title,
    description,
    url: '/depoimentos',
    locale: 'pt_BR',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: { card: 'summary', title, description, images: ['/logo.png'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
