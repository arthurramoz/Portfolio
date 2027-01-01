import AxeBuilder from '@axe-core/playwright';
import { expect, ROUTES, test } from './fixtures';

const THEMES = ['dark', 'light'] as const;

ROUTES.forEach(route => {
  test(`${route} carrega sem erro nem rolagem horizontal`, async ({
    page,
    errors,
  }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await page.waitForLoadState('networkidle');

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });

  THEMES.forEach(theme => {
    test(`${route} acessível no tema ${theme} (WCAG AA)`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(mode => {
        localStorage.setItem('@Portfolio:theme', mode);
        localStorage.setItem(
          '@Portfolio:accessibility',
          '{"largeText":false,"reduceAnimations":true}',
        );
      }, theme);
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 400) {
          window.scrollTo({ top: y, behavior: 'instant' });
          await new Promise(resolve => {
            setTimeout(resolve, 30);
          });
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      await page.waitForTimeout(300);

      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const summary = violations.flatMap(({ id, nodes }) =>
        nodes.map(
          node =>
            `${id}: ${node.target.join(' ')} ${node.any[0]?.message ?? ''}`,
        ),
      );
      expect(summary).toEqual([]);
    });
  });
});

test('o HTML já sai do servidor com os projetos (SEO)', async ({ request }) => {
  const html = await (await request.get('/projetos')).text();
  expect(html).toContain('Certeza que Tem');
  expect(html).toContain('Queimando o Bacon');
});

[
  ['/jornada', '/sobre#jornada'],
  ['/skills', '/sobre#habilidades'],
  ['/cursos', '/sobre#cursos'],
  ['/configuracoes', '/home'],
  ['/projetos/empresa', '/projetos'],
].forEach(([from, to]) => {
  test(`o endereço antigo ${from} leva para ${to}`, async ({ page }) => {
    await page.goto(from);
    await expect(page).toHaveURL(new RegExp(`${to}$`));
    const { hash } = new URL(page.url());
    if (hash) await expect(page.locator(hash)).toBeInViewport();
  });
});

test('a raiz leva para a home', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/home$/);
});
