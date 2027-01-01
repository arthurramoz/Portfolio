export interface NavItem {
  href: string;
  labelKey: string;
}

export const HOME_PATH = '/home';
export const CONTACT_PATH = '/contato';
export const CHANGELOG_PATH = '/changelog';

export const MAIN_LINKS: NavItem[] = [
  { href: '/projetos', labelKey: 'nav.projects' },
  { href: '/cases', labelKey: 'cases.page.title' },
  { href: '/sobre', labelKey: 'nav.about' },
];

export const ALL_LINKS: NavItem[] = [
  { href: HOME_PATH, labelKey: 'nav.home' },
  ...MAIN_LINKS,
  { href: CONTACT_PATH, labelKey: 'nav.cta' },
];
