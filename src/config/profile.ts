export const PROFESSIONAL_NAME = 'Arthur Moreira Ramos';
export const BRAND_NAME = 'Arthur Ramos Digital';
export const SITE_URL = 'https://www.arthur-moreira-ramos.com.br';

export const PROFILE_LINKS = {
  linkedin: 'https://www.linkedin.com/in/arthur-moreira-ramos/',
  github: 'https://github.com/arthurramoz',
  certifications:
    'https://www.linkedin.com/in/arthur-moreira-ramos/details/certifications/',
  instagram: 'https://www.instagram.com/arthurmoreira.7/',
  email: 'arthurmoreiraramosdev@gmail.com',
  phone: '(11) 94100-6962',
  phoneHref: 'tel:+5511941006962',
  whatsapp: '5511941006962',
} as const;

export const GITHUB_USERNAME = 'arthurramoz';

export const CAREER_START = { year: 2024, month: 10 } as const;

export const EDUCATION = {
  degree: 'Análise e Desenvolvimento de Sistemas',
  institution: 'FATEC',
  english: 'B2',
} as const;

export interface CompanyExperience {
  company: string;
  role: string;
  start: { year: number; month: number };
  end?: { year: number; month: number };
}

export const EXPERIENCE: Record<'mestres' | 'codotech', CompanyExperience> = {
  mestres: {
    company: 'Mestres da Web',
    role: 'Estagiário Front-End → Desenvolvedor Front-End Júnior → Desenvolvedor Full Stack',
    start: { year: 2024, month: 10 },
    end: { year: 2026, month: 7 },
  },
  codotech: {
    company: 'CodoTech',
    role: 'Desenvolvedor Full Stack',
    start: { year: 2026, month: 7 },
  },
};

export const getExperienceYears = (now: Date = new Date()) => {
  const months =
    (now.getFullYear() - CAREER_START.year) * 12 +
    (now.getMonth() + 1 - CAREER_START.month);
  return Math.max(0, Math.floor(months / 12));
};

export const getExperienceLabel = (now?: Date) => `${getExperienceYears(now)}+`;
