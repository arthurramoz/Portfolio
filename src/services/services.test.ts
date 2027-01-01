import { getProjectImage } from '@/utils/projects';
import { buildWhatsAppUrl } from './contact.service';
import { getLastYearContributions } from './github.service';
import { getProjects, selectShowcaseProjects } from './projects.service';

describe('contact.service', () => {
  it('monta o link do WhatsApp com a mensagem codificada', () => {
    const url = new URL(
      buildWhatsAppUrl(
        { name: ' Ana & Cia ', message: 'Olá!\nTudo bem?' },
        { intro: 'Oi', name: 'Nome', message: 'Mensagem' },
      ),
    );

    expect(url.origin).toBe('https://wa.me');
    expect(url.searchParams.get('text')).toBe(
      'Oi\n\nNome: Ana & Cia\nMensagem: Olá!\nTudo bem?',
    );
  });
});

describe('github.service', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('converte a resposta da API', async () => {
    const days = [{ date: '2026-01-01', count: 3, level: 1 }];
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        Response.json({ total: { lastYear: 3 }, contributions: days }),
      );
    vi.stubGlobal('fetch', fetchMock);

    await expect(getLastYearContributions('fulano')).resolves.toEqual({
      total: 3,
      days,
    });
    expect(fetchMock.mock.calls[0][0]).toContain('/fulano?y=last');
  });

  it('falha quando a API recusa (ex.: limite de uso)', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response('', { status: 429 })),
    );
    await expect(getLastYearContributions('fulano')).rejects.toThrow('429');
  });
});

describe('projects.service', () => {
  it('ordena do mais recente ao mais antigo e esconde os ocultos', async () => {
    const projects = await getProjects();
    const dates = projects.map(({ year, month = 0 }) => year * 100 + month);

    expect(dates).toEqual([...dates].sort((a, b) => b - a));
    expect(projects.some(project => project.hidden)).toBe(false);
  });

  it('a órbita começa pelos três destaques e só usa projetos com imagem', async () => {
    const home = selectShowcaseProjects(await getProjects());
    expect(home.slice(0, 3).map(project => project.homeOrder)).toEqual([
      1, 2, 3,
    ]);
    expect(home.length).toBeGreaterThan(3);
    expect(home.every(project => getProjectImage(project))).toBe(true);
  });
});
