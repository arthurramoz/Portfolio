export interface ProjectPlatform {
  title: string;
  descriptionKey: string;
  images?: string[];
  tags: string[];
  roleKey?: string;
  featuresKey?: string;
  /** Prints de celular (retrato) */
  portrait?: boolean;
}

export type ProjectType =
  | 'ecommerce'
  | 'dashboard'
  | 'landing'
  | 'saas'
  | 'other';
export type ProjectPlatformType = 'web' | 'app';

export interface ProjectItem {
  title: string;
  descriptionKey: string;
  /** Capa 4:3 usada nos cards */
  cover?: string;
  /** Icone/logo do projeto */
  logo?: string;
  images?: string[];
  tags: string[];
  link?: string;
  hidden?: boolean;
  featured?: boolean;
  roleKey?: string;
  durationKey?: string;
  highlightKey?: string;
  platforms?: ProjectPlatform[];
  year: number;
  month?: number;
  projectType: ProjectType;
  platformType: ProjectPlatformType;
}

export const COMPANY_PROJECTS: ProjectItem[] = [
  {
    title: 'AVS',
    descriptionKey: 'project.avs.desc',
    featured: true,
    year: 2026,
    month: 8,
    projectType: 'saas',
    platformType: 'web',
    images: [
      '/projects/avs/1.webp',
      '/projects/avs/2.webp',
      '/projects/avs/3.webp',
      '/projects/avs/4.webp',
      '/projects/avs/5.webp',
      '/projects/avs/6.webp',
      '/projects/avs/7.webp',
      '/projects/avs/8.webp',
      '/projects/avs/9.webp',
    ],
    tags: [
      'Next.js 15',
      'React 18',
      'TypeScript',
      'Styled-Components',
      'React Query',
      'Recharts',
      'Axios',
      'Yup',
      'React Hook Form',
    ],
    roleKey: 'project.avs.role',
    durationKey: 'project.avs.duration',
    highlightKey: 'project.avs.highlight',
  },
  {
    title: 'Certeza que Tem',
    descriptionKey: 'project.cqt.desc',
    featured: true,
    year: 2026,
    month: 7,
    projectType: 'ecommerce',
    platformType: 'web',
    cover: '/projects/covers/cqt.webp',
    logo: '/projects/logos/cqt.png',
    images: [
      '/projects/certeza-cliente/1.webp',
      '/projects/certeza-cliente/2.webp',
      '/projects/certeza-cliente/6.webp',
      '/projects/certeza-expert/4.webp',
      '/projects/certeza-expert/1.webp',
    ],
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Styled-Components',
      'Tailwind CSS',
      'MUI',
      'Chart.js',
      'Firebase',
      'Pagarme',
      'J&T Express',
    ],
    roleKey: 'project.cqt.role',
    durationKey: 'project.cqt.duration',
    highlightKey: 'project.cqt.highlight',
    platforms: [
      {
        title: 'Certeza que Tem Web Cliente',
        descriptionKey: 'project.cqt.client.desc',
        images: [
          '/projects/certeza-cliente/1.webp',
          '/projects/certeza-cliente/2.webp',
          // Oculta: contém dados pessoais de terceiros (certeza-cliente/3.webp)
          '/projects/certeza-cliente/4.webp',
          '/projects/certeza-cliente/5.webp',
          '/projects/certeza-cliente/6.webp',
        ],
        tags: [
          'Next.js 16',
          'React 18',
          'TypeScript',
          'Styled-Components',
          'React Query',
          'Chart.js',
          'Firebase',
          'Pagarme',
          'J&T Express',
          'QRCode',
        ],
        roleKey: 'project.cqt.client.role',
        featuresKey: 'project.cqt.client.features',
      },
      {
        title: 'Certeza que Tem Web Expert',
        descriptionKey: 'project.cqt.expert.desc',
        images: [
          '/projects/certeza-expert/1.webp',
          // Oculta: contém dados pessoais de terceiros (certeza-expert/2.webp)
          '/projects/certeza-expert/3.webp',
          '/projects/certeza-expert/4.webp',
        ],
        tags: [
          'Next.js 15',
          'React 18',
          'TypeScript',
          'Styled-Components',
          'React Query',
          'React Hook Form',
          'Yup',
          'Axios',
          'Toastify',
        ],
        roleKey: 'project.cqt.expert.role',
        featuresKey: 'project.cqt.expert.features',
      },
      {
        title: 'Certeza que Tem Web Master',
        descriptionKey: 'project.cqt.master.desc',
        images: [
          '/projects/certeza-master/1.webp',
          // Oculta: contém dados pessoais de terceiros (certeza-master/2.webp)
          '/projects/certeza-master/3.webp',
          '/projects/certeza-master/4.webp',
          '/projects/certeza-master/5.webp',
        ],
        tags: [
          'Next.js 15',
          'React 19',
          'TypeScript',
          'Styled-Components',
          'Tailwind CSS 4',
          'React Query',
          'Chart.js',
          'Firebase',
        ],
        roleKey: 'project.cqt.master.role',
        featuresKey: 'project.cqt.master.features',
      },
      {
        title: 'Certeza que Tem Web Seller',
        descriptionKey: 'project.cqt.seller.desc',
        images: [
          // Oculta: contém dados pessoais de terceiros (certeza-seller/1.webp)
          '/projects/certeza-seller/2.webp',
        ],
        tags: [
          'Next.js 15',
          'React 19',
          'TypeScript',
          'Styled-Components',
          'MUI 6',
          'Chart.js',
          'Swiper',
        ],
        roleKey: 'project.cqt.seller.role',
        featuresKey: 'project.cqt.seller.features',
      },
      {
        title: 'Certeza que Tem App',
        descriptionKey: 'project.cqt.app.desc',
        portrait: true,
        images: [
          '/projects/certeza-app/1.webp',
          '/projects/certeza-app/2.webp',
          '/projects/certeza-app/3.webp',
          '/projects/certeza-app/4.webp',
          '/projects/certeza-app/5.webp',
          '/projects/certeza-app/6.webp',
          // Oculta: contém dados pessoais de terceiros (certeza-app/7.webp)
        ],
        tags: ['Mobile App'],
      },
    ],
  },
  {
    title: 'Queimando o Bacon',
    descriptionKey: 'project.qb.desc',
    featured: true,
    year: 2026,
    month: 6,
    projectType: 'ecommerce',
    platformType: 'web',
    cover: '/projects/covers/qb.webp',
    logo: '/projects/logos/qb.png',
    images: [
      '/projects/queimando-bacon/1.webp',
      '/projects/queimando-bacon/2.webp',
      '/projects/queimando-bacon/3.webp',
      '/projects/queimando-bacon/4.webp',
      '/projects/queimando-bacon/5.webp',
      '/projects/queimando-bacon/6.webp',
    ],
    tags: [
      'Next.js 15',
      'React',
      'React Native',
      'Expo',
      'TypeScript',
      'Styled-Components',
      'Strapi',
      'PostgreSQL',
      'Pagarme',
      'Firebase',
    ],
    roleKey: 'project.qb.role',
    durationKey: 'project.qb.duration',
    highlightKey: 'project.qb.highlight',
    platforms: [
      {
        title: 'Queimando o Bacon App Cliente',
        descriptionKey: 'project.qb.app.desc',
        portrait: true,
        images: [
          '/projects/queimando-bacon-app/1.webp',
          '/projects/queimando-bacon-app/2.webp',
          '/projects/queimando-bacon-app/3.webp',
          // Oculta: contém dados pessoais de terceiros (queimando-bacon-app/4.webp)
          '/projects/queimando-bacon-app/5.webp',
          '/projects/queimando-bacon-app/6.webp',
          // Oculta: contém dados pessoais de terceiros (queimando-bacon-app/7.webp)
          '/projects/queimando-bacon-app/8.webp',
        ],
        tags: ['React Native', 'Expo', 'TypeScript'],
      },
      {
        title: 'Queimando o Bacon App Entregador',
        descriptionKey: 'project.qb.courier.desc',
        portrait: true,
        images: [
          // Oculta: contém dados pessoais de terceiros (queimando-bacon-entregador/1.webp)
          // Oculta: contém dados pessoais de terceiros (queimando-bacon-entregador/2.webp)
          '/projects/queimando-bacon-entregador/3.webp',
        ],
        tags: ['React Native', 'Expo', 'TypeScript'],
      },
    ],
  },
  {
    title: 'X-Mandu',
    descriptionKey: 'project.xmandu.desc',
    featured: true,
    year: 2024,
    month: 1,
    projectType: 'ecommerce',
    platformType: 'web',
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Styled-Components',
      'MUI',
      'Chart.js',
      'Swiper',
      'QRCode',
    ],
    roleKey: 'project.xmandu.role',
    durationKey: 'project.xmandu.duration',
    highlightKey: 'project.xmandu.highlight',
    platforms: [
      {
        title: 'X-Mandu Web Prestador',
        descriptionKey: 'project.xmandu.prestador.desc',
        tags: [
          'Next.js 15',
          'React 18',
          'TypeScript',
          'Styled-Components',
          'Chart.js',
          'Lucide',
          'QRCode',
        ],
        roleKey: 'project.xmandu.prestador.role',
        featuresKey: 'project.xmandu.prestador.features',
      },
      {
        title: 'X-Mandu Web Lojista',
        descriptionKey: 'project.xmandu.lojista.desc',
        tags: [
          'Next.js 15',
          'React 19',
          'TypeScript',
          'Styled-Components',
          'MUI 6',
          'Chart.js',
          'Swiper',
        ],
        roleKey: 'project.xmandu.lojista.role',
        featuresKey: 'project.xmandu.lojista.features',
      },
      {
        title: 'X-Mandu Web Master',
        descriptionKey: 'project.xmandu.master.desc',
        tags: [
          'Next.js 15',
          'React 18',
          'TypeScript',
          'Styled-Components',
          'Chart.js',
          'react-to-print',
        ],
        roleKey: 'project.xmandu.master.role',
        featuresKey: 'project.xmandu.master.features',
      },
    ],
  },
  {
    title: 'Pop Gov',
    descriptionKey: 'project.popgov.desc',
    featured: true,
    year: 2025,
    month: 11,
    projectType: 'dashboard',
    platformType: 'web',
    images: [
      '/projects/popgov/1.webp',
      '/projects/popgov/2.webp',
      '/projects/popgov/3.webp',
      '/projects/popgov/4.webp',
      '/projects/popgov/5.webp',
      '/projects/popgov/6.webp',
      '/projects/popgov/7.webp',
    ],
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Styled-Components',
      'Recharts',
      'jsPDF',
      'html2canvas',
      'react-dropzone',
      'Swiper',
    ],
    roleKey: 'project.popgov.role',
    durationKey: 'project.popgov.duration',
    highlightKey: 'project.popgov.highlight',
  },
  {
    title: 'Edugest',
    descriptionKey: 'project.edugest.desc',
    year: 2025,
    month: 10,
    projectType: 'dashboard',
    platformType: 'web',
    images: [
      '/projects/edugest/1.webp',
      '/projects/edugest/2.webp',
      '/projects/edugest/3.webp',
      '/projects/edugest/4.webp',
      '/projects/edugest/5.webp',
    ],
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Styled-Components',
      'Radix UI',
      'Recharts',
      'Chart.js',
      'React Query',
    ],
    roleKey: 'project.edugest.role',
    durationKey: 'project.edugest.duration',
    highlightKey: 'project.edugest.highlight',
  },
  {
    title: 'Impulsse',
    descriptionKey: 'project.impulsse.desc',
    year: 2024,
    month: 12,
    projectType: 'dashboard',
    platformType: 'web',
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Styled-Components',
      'Tailwind CSS',
      'Chart.js',
      'Draft.js',
      'Next Auth',
      'Swiper',
    ],
    roleKey: 'project.impulsse.role',
    durationKey: 'project.impulsse.duration',
    highlightKey: 'project.impulsse.highlight',
  },
  {
    title: 'GoTasks',
    descriptionKey: 'project.gotasks.desc',
    featured: true,
    year: 2025,
    month: 11,
    projectType: 'landing',
    platformType: 'web',
    images: [
      '/projects/gotasks/1.webp',
      '/projects/gotasks/2.webp',
      '/projects/gotasks/3.webp',
      '/projects/gotasks/4.webp',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Styled-Components', 'QRCode'],
    roleKey: 'project.gotasks.role',
    durationKey: 'project.gotasks.duration',
    highlightKey: 'project.gotasks.highlight',
  },
  {
    title: 'GTI',
    descriptionKey: 'project.gti.desc',
    featured: true,
    year: 2025,
    month: 1,
    projectType: 'saas',
    platformType: 'web',
    tags: [
      'Next.js',
      'React',
      'React Native',
      'Expo',
      'TypeScript',
      'Styled-Components',
      'Tailwind CSS',
      'MUI',
      'ApexCharts',
      'Chart.js',
      'Framer Motion',
      'React Query',
    ],
    roleKey: 'project.gti.role',
    durationKey: 'project.gti.duration',
    highlightKey: 'project.gti.highlight',
    platforms: [
      {
        title: 'GTI Web Centro de Distribuição',
        descriptionKey: 'project.gti.cd.desc',
        tags: [
          'Next.js 15',
          'React 18',
          'TypeScript',
          'Styled-Components',
          'Tailwind CSS',
          'ApexCharts',
          'React Query',
        ],
        roleKey: 'project.gti.cd.role',
        featuresKey: 'project.gti.cd.features',
      },
      {
        title: 'GTI Web Ponto de Coleta',
        descriptionKey: 'project.gti.ponto.desc',
        tags: [
          'Next.js 15',
          'React 18',
          'TypeScript',
          'Styled-Components',
          'Framer Motion',
          'React Query',
          'React Select',
        ],
        roleKey: 'project.gti.ponto.role',
        featuresKey: 'project.gti.ponto.features',
      },
      {
        title: 'GTI Web Master',
        descriptionKey: 'project.gti.master.desc',
        tags: [
          'Next.js 15',
          'React 18',
          'TypeScript',
          'Styled-Components',
          'MUI 6',
          'Chart.js',
          'React Query',
        ],
        roleKey: 'project.gti.master.role',
        featuresKey: 'project.gti.master.features',
      },
      {
        title: 'GTI Web Seller',
        descriptionKey: 'project.gti.seller.desc',
        tags: [
          'Next.js 15',
          'React 19',
          'TypeScript',
          'Tailwind CSS 4',
          'Recharts',
          'Framer Motion',
        ],
        roleKey: 'project.gti.seller.role',
        featuresKey: 'project.gti.seller.features',
      },
      {
        title: 'GTI App Entregador & Motorista',
        descriptionKey: 'project.gti.app.desc',
        tags: [
          'React Native',
          'Expo 54',
          'Expo Router',
          'TypeScript',
          'React Query',
          'Camera',
          'SecureStore',
        ],
        roleKey: 'project.gti.app.role',
        featuresKey: 'project.gti.app.features',
      },
    ],
  },
  {
    title: 'Meu Acesso',
    descriptionKey: 'project.meuacesso.desc',
    featured: true,
    year: 2025,
    month: 12,
    projectType: 'landing',
    platformType: 'web',
    images: [
      '/projects/meuacesso/1.webp',
      '/projects/meuacesso/2.webp',
      '/projects/meuacesso/3.webp',
      '/projects/meuacesso/4.webp',
      '/projects/meuacesso/5.webp',
      '/projects/meuacesso/6.webp',
      '/projects/meuacesso/7.webp',
      '/projects/meuacesso/8.webp',
    ],
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Styled-Components',
      'Framer Motion',
      'Credit Card UI',
    ],
    roleKey: 'project.meuacesso.role',
    durationKey: 'project.meuacesso.duration',
    highlightKey: 'project.meuacesso.highlight',
  },
  {
    title: 'Dra. Solange',
    descriptionKey: 'project.solange.desc',
    featured: true,
    year: 2026,
    month: 6,
    projectType: 'landing',
    platformType: 'web',
    link: 'https://adv-solange-pied.vercel.app/',
    cover: '/projects/covers/solange.webp',
    logo: '/projects/logos/solange.svg',
    images: [
      '/projects/advogada/1.webp',
      '/projects/advogada/2.webp',
      '/projects/advogada/3.webp',
      '/projects/advogada/4.webp',
      '/projects/advogada/5.webp',
      '/projects/advogada/6.webp',
    ],
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Styled-Components',
      'Responsive Design',
      'Landing Page',
      'UI/UX',
    ],
    roleKey: 'project.solange.role',
    durationKey: 'project.solange.duration',
    highlightKey: 'project.solange.highlight',
  },
];

export const PERSONAL_PROJECTS: ProjectItem[] = [
  {
    title: 'Portfólio v3',
    descriptionKey: 'project.portfolio3.desc',
    featured: true,
    year: 2026,
    month: 10,
    projectType: 'landing',
    platformType: 'web',
    link: 'https://www.arthur-moreira-ramos.com.br',
    cover: '/projects/covers/portfolio.webp',
    logo: '/projects/logos/portfolio.svg',
    images: [
      '/projects/portfolio-v3/1.webp',
      '/projects/portfolio-v3/2.webp',
      '/projects/portfolio-v3/3.webp',
    ],
    tags: [
      'Next.js 15',
      'React',
      'TypeScript',
      'Styled-Components',
      'Motion',
      'i18n',
      'Accessibility',
    ],
    roleKey: 'project.portfolio3.role',
    highlightKey: 'project.portfolio3.highlight',
    platforms: [
      {
        title: 'Mobile',
        descriptionKey: 'project.portfolio3.mobile.desc',
        portrait: true,
        images: [
          '/projects/portfolio-v3/m/1.webp',
          '/projects/portfolio-v3/m/2.webp',
          '/projects/portfolio-v3/m/3.webp',
          '/projects/portfolio-v3/m/4.webp',
          '/projects/portfolio-v3/m/5.webp',
        ],
        tags: ['Responsive', 'Light & Dark'],
      },
    ],
  },
  {
    title: 'Elementa',
    descriptionKey: 'project.elementa.desc',
    year: 2025,
    month: 10,
    projectType: 'saas',
    platformType: 'web',
    cover: '/projects/covers/elementa.webp',
    logo: '/projects/logos/elementa.svg',
    images: [
      '/projects/elementa/7.webp',
      '/projects/elementa/8.webp',
      '/projects/elementa/9.webp',
      '/projects/elementa/10.webp',
      '/projects/elementa/1.webp',
      '/projects/elementa/3.webp',
      // Oculta: contém dados pessoais de terceiros (elementa/5.webp)
      '/projects/elementa/4.webp',
      '/projects/elementa/6.webp',
      '/projects/elementa/2.webp',
    ],
    tags: [
      'Next.js 15',
      'React',
      'TypeScript',
      'Styled-Components',
      'Firebase',
      'Framer Motion',
      'Gamification',
    ],
  },
  {
    title: 'ElevenLabs',
    descriptionKey: 'project.elevenlabs.desc',
    year: 2025,
    month: 9,
    projectType: 'landing',
    platformType: 'web',
    cover: '/projects/covers/elevenlabs.webp',
    logo: '/projects/logos/elevenlabs.svg',
    images: [
      '/projects/eleven-labs.webp',
      '/projects/eleven-labs2.webp',
      '/projects/eleven-labs3.webp',
      '/projects/eleven-labs4.webp',
      '/projects/eleven-labs6.webp',
    ],
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'JavaScript',
      'JSX',
      'HTML',
      'CSS',
      'Styled-Components',
    ],
    link: 'https://project-eleven-lab.vercel.app/conversational-ai/dashboard',
  },
  {
    title: 'Portfólio v1',
    descriptionKey: 'project.portfolio.desc',
    year: 2024,
    month: 3,
    projectType: 'landing',
    platformType: 'web',
    images: [
      '/projects/first-portfolio.webp',
      '/projects/first-portfolio2.webp',
      '/projects/first-portfolio3.webp',
      '/projects/first-portfolio4.webp',
    ],
    tags: ['JavaScript', 'HTML', 'CSS'],
    link: 'https://arthurramoz.github.io/Portfolio-1/index.html',
  },
  {
    title: 'Paragrafeado',
    descriptionKey: 'project.paragrafeado.desc',
    year: 2023,
    month: 8,
    projectType: 'other',
    platformType: 'web',
    images: ['/projects/paragrafeado.webp'],
    tags: ['React', 'JavaScript', 'JSX', 'HTML', 'CSS'],
    link: 'https://arthurramoz.github.io/paragrafeado-react/',
    hidden: true,
  },
];

export const UNIVERSITY_PROJECTS: ProjectItem[] = [
  {
    title: 'Netflix CRUD',
    descriptionKey: 'project.netflix.desc',
    year: 2023,
    month: 6,
    projectType: 'other',
    platformType: 'web',
    images: ['/projects/netflix.webp'],
    tags: ['JavaScript', 'JQuery', 'PHP', 'MySQL', 'HTML', 'CSS'],
    hidden: true,
  },
  {
    title: 'Super Calculadora C',
    descriptionKey: 'project.calculadora.desc',
    year: 2023,
    month: 4,
    projectType: 'other',
    platformType: 'web',
    tags: ['C'],
    hidden: true,
  },
];

export const ALL_PROJECTS: ProjectItem[] = [
  ...COMPANY_PROJECTS,
  ...PERSONAL_PROJECTS,
  ...UNIVERSITY_PROJECTS,
].sort((a, b) => {
  const dateA = a.year * 100 + (a.month ?? 0);
  const dateB = b.year * 100 + (b.month ?? 0);
  return dateB - dateA;
});

/** Projetos mostrados na home, na ordem em que aparecem */
const HOME_FEATURED_TITLES = [
  'Certeza que Tem',
  'Queimando o Bacon',
  'Dra. Solange',
];

export const HOME_FEATURED_PROJECTS: ProjectItem[] = HOME_FEATURED_TITLES.map(
  title => ALL_PROJECTS.find(project => project.title === title),
).filter((project): project is ProjectItem => !!project);

export const VISIBLE_PROJECTS_COUNT = ALL_PROJECTS.filter(
  project => !project.hidden,
).length;
