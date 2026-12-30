import type { Metadata } from 'next';

const title = 'Experiência profissional | Arthur Moreira Ramos';
const description =
  'Trajetória de Arthur Moreira Ramos: de estagiário Front-End na Mestres da Web a Desenvolvedor Full Stack na CodoTech.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/jornada' },
  openGraph: {
    title,
    description,
    url: '/jornada',
    locale: 'pt_BR',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: { card: 'summary', title, description, images: ['/logo.png'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
