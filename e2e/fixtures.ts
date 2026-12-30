import { test as base } from '@playwright/test';

const PIXEL = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
);

const contributions = Array.from({ length: 364 }, (_, index) => ({
  date: new Date(Date.UTC(2026, 0, index + 1)).toISOString().slice(0, 10),
  count: index % 5,
  level: index % 5,
}));

/**
 * Página sem rede externa: as APIs de terceiros respondem dados fixos, para o
 * teste não depender de limite de uso nem de estarem no ar.
 */
export const test = base.extend<{ errors: string[] }>({
  errors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => {
        if (message.type() === 'error') errors.push(message.text());
      });

      await page.route(
        'https://github-contributions-api.jogruber.de/**',
        route =>
          route.fulfill({ json: { total: { lastYear: 1234 }, contributions } }),
      );
      await page.route('https://flagcdn.com/**', route =>
        route.fulfill({ contentType: 'image/png', body: PIXEL }),
      );
      await page.route('https://www.googletagmanager.com/**', route =>
        route.fulfill({ contentType: 'text/javascript', body: '' }),
      );
      // O aviso de cookies tem teste próprio
      await page.addInitScript(() => {
        localStorage.setItem('@Portfolio:cookie-consent', 'denied');
      });

      await use(errors);
    },
    { auto: true },
  ],
});

export { expect } from '@playwright/test';

export const ROUTES = [
  '/home',
  '/projetos',
  '/cases',
  '/jornada',
  '/skills',
  '/cursos',
  '/contato',
  '/configuracoes',
  '/changelog',
  '/depoimentos',
  '/under-development',
];
