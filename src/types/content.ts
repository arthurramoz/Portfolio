import type { Language } from './language';

export interface CaseMetric {
  labelKey: string;
  valueKey: string;
}

export interface CaseStudy {
  id: string;
  titleKey: string;
  summaryKey: string;
  domainKey: string;
  problemKey: string;
  approachKey: string;
  resultKey: string;
  tags: string[];
  metrics: CaseMetric[];
  accentColor: string;
  /** Nome do ícone em `@/config/icons` */
  icon: string;
}

export type TimelineCategory = 'work' | 'milestone' | 'education';
export type CompanyKey = 'mestres' | 'codotech';

export interface TimelineEntry {
  id: string;
  category: TimelineCategory;
  company?: CompanyKey;
  icon?: string;
  year: number;
  month?: number;
  titleKey: string;
  descriptionKey: string;
  highlight?: boolean;
}

export interface CourseItem {
  title: string;
  platform: string;
  month: number;
  year: number;
  hours: number;
  skills?: string[];
}

export interface Skill {
  name: string;
  icon: string;
  color: string;
  /** 1 a 5: define o tamanho do bloco */
  level: number;
}

export interface SkillRow {
  labelKey: string;
  skills: Skill[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quoteKey: string;
}

export interface VersionEntry {
  version: string;
  date: string;
  label: string;
  highlights: Partial<Record<Language, string[]>> & { pt: string[] };
}
