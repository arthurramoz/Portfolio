import { expect, test } from './fixtures';

test('da home ao detalhe do projeto', async ({ page }) => {
  await page.goto('/home');
  const project = page.getByRole('link', {
    name: 'Certeza que Tem',
    exact: true,
  });
  const dialog = page.getByRole('dialog', { name: 'Certeza que Tem' });

  await project.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(project).toBeFocused();

  await page.goto((await project.getAttribute('href')) ?? '');
  await expect(page).toHaveURL(/\/projetos\?project=/);
  await expect(dialog).toBeVisible();
});

test('filtra os projetos', async ({ page }) => {
  await page.goto('/projetos');
  const filter = page.getByRole('button', { name: /^Landing/ });
  const count = Number(await filter.locator('span').textContent());

  await filter.click();
  await expect(page.locator('main article')).toHaveCount(count);
});

test('currículos em português e inglês existem', async ({ page, request }) => {
  await page.goto('/home');
  await page
    .locator('main')
    .getByRole('button', { name: /baixar cv/i })
    .click();

  const links = page.getByRole('dialog').getByRole('link');
  await expect(links).toHaveCount(2);
  const hrefs = await links.evaluateAll(items =>
    items.map(item => item.getAttribute('href') ?? ''),
  );
  const responses = await Promise.all(hrefs.map(href => request.get(href)));
  responses.forEach(response => {
    expect(response.headers()['content-type']).toContain('pdf');
  });
});

test('contato abre o WhatsApp com o texto pronto', async ({
  page,
  context,
}) => {
  await context.route('https://wa.me/**', route =>
    route.fulfill({ contentType: 'text/html', body: 'WhatsApp' }),
  );
  await page.goto('/contato');
  await page.getByLabel('Nome').fill('Ana');
  await page.getByLabel('Mensagem').fill('Vamos conversar?');

  const popup = context.waitForEvent('page');
  await page.locator('main form button[type=submit]').click();

  const url = new URL((await popup).url());
  expect(url.searchParams.get('text')).toContain('Vamos conversar?');
  await expect(page.locator('main').getByRole('status')).toBeVisible();
});

test('o idioma escolhido vale depois de recarregar', async ({
  page,
  isMobile,
}) => {
  await page.goto('/sobre');
  const menu = isMobile ? /abrir menu/i : /configurações/i;
  await page.locator('header').getByRole('button', { name: menu }).click();
  await page.getByRole('button', { name: 'English' }).click();

  await expect(page.locator('html')).toHaveAttribute('lang', /^en/);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', /^en/);
  await expect(page.locator('h1')).toHaveText(/about me/i);
});

test('teclado: pular para o conteúdo', async ({ page }) => {
  await page.goto('/home');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('menu do celular abre, navega e fecha', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'o menu lateral só existe no celular');
  await page.goto('/home');

  const opener = page.locator('nav, header').getByRole('button', {
    name: /menu/i,
  });
  await opener.first().click();
  const menu = page.getByRole('dialog');
  await expect(menu).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();

  await opener.first().click();
  await menu
    .getByRole('link', { name: /projetos/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/projetos/);
  await expect(menu).toBeHidden();
});

test('sem a API do GitHub a home explica a falha', async ({ page }) => {
  await page.route('https://github-contributions-api.jogruber.de/**', route =>
    route.fulfill({ status: 429 }),
  );
  await page.goto('/home');
  await page.locator('#github').scrollIntoViewIfNeeded();
  await expect(page.getByText(/não foi possível carregar/i)).toBeVisible({
    timeout: 10_000,
  });
});

test('o aviso de cookies aparece uma vez', async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('visited')) {
      sessionStorage.setItem('visited', '1');
      localStorage.removeItem('@Portfolio:cookie-consent');
    }
  });
  await page.goto('/home');
  const banner = page.getByRole('region', { name: /cookie/i });
  await expect(banner).toBeVisible();
  await banner.getByRole('button').first().click();
  await expect(banner).toBeHidden();
});
