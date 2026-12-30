import type { UseQueryResult } from '@tanstack/react-query';
import { screen } from '@testing-library/react';
import { renderApp } from '@/test/render';
import AccessibilityWidget from './AccessibilityWidget';
import ContentState from './ContentState';
import CookieConsent from './CookieConsent';
import Pagination from './Pagination';
import ResumeModal from './ResumeModal';

describe('Pagination', () => {
  it('avança, marca a página atual e trava no início', async () => {
    const onPageChange = vi.fn();
    const { user } = renderApp(
      <Pagination currentPage={1} totalPages={3} onPageChange={onPageChange} />,
    );

    expect(screen.getByRole('button', { name: '1' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    const [previous, ...rest] = screen.getAllByRole('button');
    expect(previous).toBeDisabled();

    await user.click(rest[rest.length - 1]);
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('some quando há uma página só', () => {
    renderApp(
      <Pagination currentPage={1} totalPages={1} onPageChange={vi.fn()} />,
    );
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });
});

describe('ContentState', () => {
  const show = (query: Partial<UseQueryResult<string[]>>) =>
    renderApp(
      <ContentState query={query as UseQueryResult<string[]>} empty="Nada aqui">
        {items => <p>{items.join(', ')}</p>}
      </ContentState>,
    );

  it('mostra carregando', () => {
    show({ isPending: true });
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('mostra o erro e permite tentar de novo', async () => {
    const refetch = vi.fn();
    const { user } = show({ isError: true, refetch });
    expect(screen.getByRole('alert')).toBeInTheDocument();
    await user.click(screen.getByRole('button'));
    expect(refetch).toHaveBeenCalled();
  });

  it('mostra vazio e conteúdo', () => {
    const { unmount } = show({ data: [] });
    expect(screen.getByText('Nada aqui')).toBeInTheDocument();
    unmount();
    show({ data: ['a', 'b'] });
    expect(screen.getByText('a, b')).toBeInTheDocument();
  });
});

describe('ResumeModal', () => {
  it('oferece os currículos em português e inglês e prende o foco', async () => {
    const onClose = vi.fn();
    const { user } = renderApp(<ResumeModal isOpen onClose={onClose} />);
    const links = screen.getAllByRole('link');

    expect(links.map(link => link.getAttribute('href'))).toEqual([
      '/resume/Arthur%20Moreira%20Ramos.pdf',
      '/resume/Arthur%20Moreira%20Ramos%20English.pdf',
    ]);

    links[1].focus();
    await user.tab();
    expect(screen.getByRole('button', { name: /fechar/i })).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalled();
  });
});

describe('AccessibilityWidget', () => {
  it('liga "textos grandes" e guarda a escolha', async () => {
    const { user } = renderApp(<AccessibilityWidget />);
    await user.click(screen.getByRole('button'));
    const [largeText] = screen.getAllByRole('switch');

    await user.click(largeText);

    expect(largeText).toBeChecked();
    expect(document.documentElement).toHaveClass('a11y-large-text');
    expect(localStorage.getItem('@Portfolio:accessibility')).toContain(
      '"largeText":true',
    );
  });
});

describe('CookieConsent', () => {
  it('aparece uma vez e guarda a recusa', async () => {
    const { user } = renderApp(<CookieConsent />);
    const [decline] = await screen.findAllByRole(
      'button',
      {},
      { timeout: 3000 },
    );
    await user.click(decline);
    expect(localStorage.getItem('@Portfolio:cookie-consent')).toBe('denied');
  });
});
