import { screen, waitFor, within } from '@testing-library/react';
import { renderApp } from '@/test/render';
import ProjectsPage from './index';

describe('página de projetos', () => {
  const cards = () => screen.getAllByRole('article').length;

  it('filtra e a contagem do botão bate com os cards', async () => {
    const { user } = renderApp(<ProjectsPage />);
    const landing = await screen.findByRole('button', { name: /^Landing/ });
    const total = cards();

    await user.click(landing);

    expect(landing).toHaveAttribute('aria-pressed', 'true');
    expect(cards()).toBe(
      Number(within(landing).getByText(/^\d+$/).textContent),
    );
    expect(cards()).toBeLessThan(total);
  });

  it('as capas carregam direto, sem esperar a conversão de imagem', async () => {
    const { container } = renderApp(<ProjectsPage />);
    await screen.findByRole('button', { name: 'Elementa' });
    const sources = Array.from(container.querySelectorAll('article img'), img =>
      img.getAttribute('srcset'),
    );

    expect(sources.length).toBeGreaterThan(0);
    sources.forEach(source => {
      expect(source).toContain('/projects/covers/');
      expect(source).not.toContain('/_next/image');
    });
  });

  it('abre pelo teclado', async () => {
    const { user } = renderApp(<ProjectsPage />);
    (await screen.findByRole('button', { name: 'Elementa' })).focus();
    await user.keyboard('{Enter}');
    expect(
      screen.getByRole('dialog', { name: 'Elementa' }),
    ).toBeInTheDocument();
  });

  it.each([
    ['Behind the Visor', 'https://behind-the-visor.vercel.app'],
    ['Celina Linhares', 'https://celina-linhares-advocacia.vercel.app/'],
    ['Elementa', 'https://www.playelementa.com/'],
  ])('%s leva ao site publicado em nova aba', async (title, href) => {
    renderApp(<ProjectsPage />);
    const live = await screen.findByRole('link', {
      name: `Ver site: ${title}`,
    });
    expect(live).toHaveAttribute('href', href);
    expect(live).toHaveAttribute('target', '_blank');
    expect(live).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it.each(['Certeza que Tem', 'Queimando o Bacon'])(
    '%s não leva para fora do portfólio',
    async title => {
      const { user } = renderApp(<ProjectsPage />);
      const opener = await screen.findByRole('button', { name: title });
      expect(
        screen.queryByRole('link', { name: `Ver site: ${title}` }),
      ).not.toBeInTheDocument();

      await user.click(opener);
      const dialog = screen.getByRole('dialog', { name: title });
      expect(within(dialog).queryByRole('link')).not.toBeInTheDocument();
    },
  );

  it('abre o modal, fecha com Esc e devolve o foco', async () => {
    const { user } = renderApp(<ProjectsPage />);
    const opener = await screen.findByRole('button', {
      name: 'Certeza que Tem',
    });

    await user.click(opener);
    const dialog = screen.getByRole('dialog', { name: 'Certeza que Tem' });
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    expect(document.body.style.overflow).toBe('hidden');

    await user.keyboard('{Escape}');
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
    expect(opener).toHaveFocus();
    expect(document.body.style.overflow).toBe('');
  });

  it('abre direto o projeto do link', async () => {
    window.history.replaceState(null, '', '/projetos?project=elementa');
    renderApp(<ProjectsPage />);
    expect(
      await screen.findByRole('dialog', { name: /elementa/i }),
    ).toBeInTheDocument();
  });
});
