import type {
  CaseStudy,
  CourseItem,
  SkillRow,
  Testimonial,
  TimelineEntry,
  VersionEntry,
} from '@/types/content';

/**
 * Acesso aos dados de conteúdo. Hoje eles vêm de JSON em `src/mock`; para usar
 * uma API, troque o corpo destas funções por chamadas HTTP com o mesmo contrato.
 * O import dinâmico mantém os dados fora do bundle inicial das páginas.
 */
export const getCaseStudies = async (): Promise<CaseStudy[]> =>
  (await import('@/mock/cases.json')).default;

export const getTimeline = async (): Promise<TimelineEntry[]> =>
  (await import('@/mock/timeline.json')).default as TimelineEntry[];

export const getCourses = async (): Promise<CourseItem[]> =>
  (await import('@/mock/courses.json')).default;

export const getSkills = async (): Promise<SkillRow[]> =>
  (await import('@/mock/skills.json')).default;

export const getTestimonials = async (): Promise<Testimonial[]> =>
  (await import('@/mock/testimonials.json')).default;

/** Versões do portfólio, da mais recente para a mais antiga. */
export const getVersions = async (): Promise<VersionEntry[]> =>
  (await import('@/mock/versions.json')).default;
