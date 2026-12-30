import type { IconType } from 'react-icons';
import {
  FiBox,
  FiGrid,
  FiLayout,
  FiMoreHorizontal,
  FiShoppingCart,
} from 'react-icons/fi';
import type { ProjectType } from '@/types/project';

export type ProjectFilter = 'all' | ProjectType;

export const PROJECT_FILTERS: ProjectFilter[] = [
  'all',
  'ecommerce',
  'saas',
  'dashboard',
  'landing',
  'other',
];

export const PROJECT_TYPE_ICONS: Record<ProjectType, IconType> = {
  ecommerce: FiShoppingCart,
  dashboard: FiGrid,
  landing: FiLayout,
  saas: FiBox,
  other: FiMoreHorizontal,
};
