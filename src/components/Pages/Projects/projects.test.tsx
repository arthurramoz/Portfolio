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

  it('abre pelo teclado', async () => {
    const { user } = renderApp(<ProjectsPage />);
    (await screen.findByRole('button', { name: 'Portfólio v1' })).focus();
    await user.keyboard('{Enter}');
    expect(
      screen.getByRole('dialog', { name: 'Portfólio v1' }),
    ).toBeInTheDocument();
  });

  it('o site publicado abre em nova aba', async () => {
    renderApp(<ProjectsPage />);
    const live = await screen.findByRole('link', { name: /: Dra. Solange/ });
    expect(live).toHaveAttribute('target', '_blank');
    expect(live).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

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
