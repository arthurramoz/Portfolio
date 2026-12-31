import { screen, waitFor } from '@testing-library/react';
import { renderApp } from '@/test/render';
import CasesPage from './Cases';
import Contact from './Contact';
import CoursesPage from './Courses';
import GitHub from './Home/Sections/GitHub';
import SettingsPage from './Settings';
import TestimonialsPage from './Testimonials';
import TimelinePage from './Timeline';

describe('Contato', () => {
  it('abre o WhatsApp com a mensagem e oferece o link de reserva', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    const { user } = renderApp(<Contact />);

    await user.type(screen.getByLabelText('Nome'), 'Ana');
    await user.type(screen.getByLabelText('Mensagem'), 'Oi, Arthur');
    await user.click(screen.getByRole('button', { name: /enviar|whatsapp/i }));

    const url = String(open.mock.calls[0][0]);
    expect(new URL(url).searchParams.get('text')).toContain('Oi, Arthur');
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /whatsapp/i })).toHaveAttribute(
      'href',
      url,
    );
  });

  it('não abre nada com o formulário vazio', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    open.mockClear();
    const { user } = renderApp(<Contact />);
    await user.click(screen.getByRole('button', { name: /enviar|whatsapp/i }));
    expect(open).not.toHaveBeenCalled();
  });
});

describe('Cursos', () => {
  it('filtra por organização e volta para a primeira página', async () => {
    const { user } = renderApp(<CoursesPage />);
    await screen.findAllByRole('article');
    await user.click(screen.getByRole('button', { name: '2' }));

    const [organization] = screen
      .getAllByRole('button')
      .filter(button => button.hasAttribute('aria-expanded'));
    await user.click(organization);
    await user.click(screen.getByRole('button', { name: 'Cisco' }));

    screen.getAllByRole('article').forEach(card => {
      expect(card).toHaveTextContent('Cisco');
    });
  });
});

describe('Jornada', () => {
  it('filtra por categoria', async () => {
    const { user } = renderApp(<TimelinePage />);
    const total = (await screen.findAllByRole('article')).length;
    const chips = screen
      .getAllByRole('button')
      .filter(button => button.hasAttribute('aria-pressed'));

    await user.click(chips[chips.length - 1]);

    await waitFor(() =>
      expect(screen.getAllByRole('article').length).toBeLessThan(total),
    );
  });
});

describe('Cases', () => {
  it('expande um caso por vez no próprio card', async () => {
    const { user } = renderApp(<CasesPage />);
    const [first, second] = await screen.findAllByRole('button');
    await user.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(second).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('Depoimentos', () => {
  it('mostra o estado vazio sem inventar depoimentos', async () => {
    renderApp(<TestimonialsPage />);
    await waitFor(() =>
      expect(screen.queryByRole('status')).not.toBeInTheDocument(),
    );
    expect(screen.queryByRole('figure')).not.toBeInTheDocument();
  });
});

describe('Configurações', () => {
  it('troca o idioma da página e guarda a escolha', async () => {
    const { user } = renderApp(<SettingsPage />);
    const heading = screen.getByRole('heading', { level: 1 });
    const before = heading.textContent;

    await user.click(screen.getByRole('button', { name: /Português/ }));
    await user.click(screen.getByRole('button', { name: /English/ }));

    await waitFor(() => expect(heading.textContent).not.toBe(before));
    expect(localStorage.getItem('@Portfolio:lang')).toBe('en');
    expect(document.documentElement).toHaveAttribute('lang', 'en');
  });

  it('troca o tema', async () => {
    const { user } = renderApp(<SettingsPage />);
    const [theme] = screen.getAllByRole('switch');
    expect(theme).toBeChecked();
    await user.click(theme);
    expect(theme).not.toBeChecked();
    expect(localStorage.getItem('@Portfolio:theme')).toBe('light');
  });
});

describe('GitHub', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('mostra o total do último ano', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        Response.json({
          total: { lastYear: 1793 },
          contributions: [{ date: '2026-01-01', count: 1, level: 1 }],
        }),
      ),
    );
    renderApp(<GitHub />);
    expect(await screen.findByText('1.793 no último ano')).toBeInTheDocument();
  });

  it('explica quando a API falha, sem mostrar zero', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    renderApp(<GitHub />);
    expect(
      await screen.findByText(/não foi possível/i, {}, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });
});
