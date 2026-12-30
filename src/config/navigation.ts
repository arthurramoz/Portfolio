import type { IconType } from 'react-icons';
import { FiAward, FiLayers } from 'react-icons/fi';

export interface NavItem {
  href: string;
  labelKey: string;
  icon?: IconType;
}

export const HOME_PATH = '/home';

export const MAIN_LINKS: NavItem[] = [
  { href: '/projetos', labelKey: 'nav.projects' },
  { href: '/jornada', labelKey: 'nav.timeline' },
  { href: '/cases', labelKey: 'nav.cases' },
];

/** Agrupados sob "Perfil" no menu e no rodapé. */
export const PROFILE_MENU: NavItem[] = [
  { href: '/skills', labelKey: 'nav.skills', icon: FiLayers },
  { href: '/cursos', labelKey: 'nav.courses', icon: FiAward },
];

/** Seções da home: `id` é o atributo da `<section>` correspondente. */
export const HOME_SECTIONS = [
  { id: 'home', labelKey: 'nav.home' },
  { id: 'projects', labelKey: 'home.featured.tag' },
  { id: 'sobre-mim', labelKey: 'about.title' },
  { id: 'github', labelKey: 'github.viewProfile' },
] as const;

export const HOME_SECTION_IDS = HOME_SECTIONS.map(section => section.id);
