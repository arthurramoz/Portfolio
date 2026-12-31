import { screen } from '@testing-library/react';
import { renderApp } from '@/test/render';
import CasesPage from './Cases';
import Contact from './Contact';
import AboutPage from './About';
import CoursesSection from './About/Courses';
import GitHub from './Home/Sections/GitHub';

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
    const { user } = renderApp(<CoursesSection />);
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

describe('Sobre', () => {
  it('junta jornada completa, habilidades e cursos, com atalhos', async () => {
    renderApp(<AboutPage />);

    ['Minha Jornada', 'Habilidades', 'Cursos'].forEach(name => {
      const id = screen
        .getByRole('link', { name })
        .getAttribute('href')
        ?.slice(1);
      expect(
        screen.getByRole('heading', { level: 2, name }).closest('section'),
      ).toHaveAttribute('id', id);
    });

    expect(await screen.findByText(/CodoTech$/)).toBeInTheDocument();
    expect(
      await screen.findByText('Tailwind', { selector: 'li' }),
    ).toBeInTheDocument();
  });
});

describe('Cases', () => {
  it('mostra os dados do caso e abre outro sem fechar o primeiro', async () => {
    const { user } = renderApp(<CasesPage />);
    const [first, second] = await screen.findAllByRole('button');
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(second).toHaveAttribute('aria-expanded', 'false');

    await user.click(second);
    expect(second).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByText('Factory Pattern')).toHaveLength(1);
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
