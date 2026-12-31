import { screen, waitFor } from '@testing-library/react';
import { renderApp } from '@/test/render';
import Navbar from './index';

vi.mock('next/navigation', () => ({ usePathname: () => '/projetos' }));

describe('menu', () => {
  it('mostra as páginas e marca a atual', () => {
    renderApp(<Navbar />);
    const current = screen.getByRole('link', { name: 'Projetos' });
    expect(current).toHaveAttribute('aria-current', 'page');
    ['Cases', 'Sobre', 'Contato'].forEach(name =>
      expect(screen.getByRole('link', { name })).not.toHaveAttribute(
        'aria-current',
      ),
    );
  });

  it('troca o tema e o idioma pela engrenagem e guarda a escolha', async () => {
    const { user } = renderApp(<Navbar />);
    await user.click(screen.getByRole('button', { name: 'Configurações' }));

    const dark = screen.getByRole('switch', { name: 'Modo Escuro' });
    expect(dark).toBeChecked();
    await user.click(dark);
    expect(dark).not.toBeChecked();
    expect(localStorage.getItem('@Portfolio:theme')).toBe('light');

    await user.click(screen.getByRole('button', { name: 'English' }));
    expect(
      await screen.findByRole('link', { name: 'About' }),
    ).toBeInTheDocument();
    expect(localStorage.getItem('@Portfolio:lang')).toBe('en');
    expect(document.documentElement).toHaveAttribute('lang', 'en');
  });

  it('o menu do celular fecha com Esc e devolve o foco', async () => {
    const { user } = renderApp(<Navbar />);
    const opener = screen.getByLabelText('Abrir menu');
    await user.click(opener);
    expect(screen.getByRole('dialog', { name: 'Menu' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
    expect(opener).toHaveFocus();
  });
});
