export type ProjectType =
  | 'ecommerce'
  | 'dashboard'
  | 'landing'
  | 'saas'
  | 'other';

export type ProjectPlatformType = 'web' | 'app';

export type ProjectContext = 'professional' | 'personal' | 'academic';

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

export interface ProjectItem {
  title: string;
  context: ProjectContext;
  /** Posição na seleção da home; ausente quando o projeto não aparece lá */
  homeOrder?: number;
  descriptionKey: string;
  /** Capa 4:3 usada nos cards */
  cover?: string;
  /** Ícone/logo do projeto */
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
