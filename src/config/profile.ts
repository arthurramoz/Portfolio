/**
 * Fonte única das informações profissionais exibidas no portfólio.
 *
 * Estes números representam a carreira inteira e não são calculados a partir
 * dos projetos cadastrados em `projects.ts`: o portfólio exibe apenas uma
 * seleção. As categorias se sobrepõem e nunca devem ser somadas.
 */

export const PROFESSIONAL_NAME = 'Arthur Moreira Ramos';
export const BRAND_NAME = 'Arthur Ramos Digital';
export const SITE_URL = 'https://www.arthur-moreira-ramos.com.br';

export const PROFILE_LINKS = {
  linkedin: 'https://www.linkedin.com/in/arthur-moreira-ramos/',
  github: 'https://github.com/arthurramoz',
  email: 'arthurmoreiraramosdev@gmail.com',
} as const;

/** Início da experiência profissional (estágio Front-End na Mestres da Web). */
export const CAREER_START = { year: 2024, month: 10 } as const;

export const CAREER_STATS = {
  professionalProjects: '20+',
  frontendProjects: '15+',
  fullstackProjects: '9+',
  builtFromScratch: '11',
  inProduction: '12',
  mobileAppsPublished: '4',
  internationalProjects: '2',
} as const;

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

export const MESTRES_STATS = {
  projects: '14',
  internsSupported: '8',
  realtimeUsers: '80',
  backendRequestsRefactored: '~80%',
  responseTimeReduction: '~70%',
} as const;

export const CODOTECH_STATS = {
  projects: '6',
  clients: '7',
  mediaUploadBefore: '8–12 s',
  mediaUploadAfter: '1–3 s',
} as const;

/** Anos completos de experiência profissional desde CAREER_START. */
export const getExperienceYears = (now: Date = new Date()) => {
  const months =
    (now.getFullYear() - CAREER_START.year) * 12 +
    (now.getMonth() + 1 - CAREER_START.month);
  return Math.max(0, Math.floor(months / 12));
};

/** Texto curto para contadores, ex.: "2+". */
export const getExperienceLabel = (now?: Date) => `${getExperienceYears(now)}+`;
