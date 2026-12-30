import type { CompanyKey, TimelineCategory } from '@/types/content';

export const TIMELINE_CATEGORIES: TimelineCategory[] = [
  'work',
  'milestone',
  'education',
];

export const COMPANIES: Record<CompanyKey, { name: string; logo: string }> = {
  mestres: { name: 'Mestres da Web', logo: '/logos/mestres.svg' },
  codotech: { name: 'CodoTech', logo: '/logos/codotech-icon.webp' },
};
