export type ProjectType =
  | 'ecommerce'
  | 'dashboard'
  | 'landing'
  | 'saas'
  | 'other';

export type ProjectPlatformType = 'web' | 'app';

export type ProjectContext = 'professional' | 'personal' | 'academic';

export type ProjectTone = 'navy' | 'sky' | 'peach' | 'red' | 'sand' | 'lilac';

export interface ProjectPlatform {
  title: string;
  descriptionKey: string;
  images?: string[];
  tags: string[];
  roleKey?: string;
  featuresKey?: string;
  portrait?: boolean;
}

export interface ProjectItem {
  title: string;
  context: ProjectContext;
  homeOrder?: number;
  descriptionKey: string;
  cover?: string;
  tone?: ProjectTone;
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
