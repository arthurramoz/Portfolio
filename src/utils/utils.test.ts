import type { ContributionDay } from '@/types/github';
import type { ProjectItem } from '@/types/project';
import { groupByWeek } from './contributions';
import { detectLanguage } from './language';
import { getDaysUntilLaunch } from './launch';
import { getPageWindow } from './pagination';
import {
  countByFilter,
  findProjectByName,
  getProjectHref,
  groupProjects,
} from './projects';
import { splitTitle } from './timeline';

const project = (title: string, extra: Partial<ProjectItem> = {}) =>
  ({ title, projectType: 'saas', tags: [], ...extra } as ProjectItem);

describe('detectLanguage', () => {
  it('respeita a escolha salva', () => {
    expect(detectLanguage('fr', ['pt-BR'])).toBe('fr');
  });

  it('usa a primeira preferência atendida do navegador', () => {
    expect(detectLanguage(null, ['de-DE', 'es-MX', 'pt-BR'])).toBe('es');
  });

  it('cai no inglês quando nada serve', () => {
    expect(detectLanguage('xx', ['de-DE'])).toBe('en');
  });
});

describe('getPageWindow', () => {
  it('centraliza a página atual', () => {
    expect(getPageWindow(6, 10)).toEqual([4, 5, 6, 7, 8]);
  });

  it('não passa do início nem do fim', () => {
    expect(getPageWindow(1, 10)).toEqual([1, 2, 3, 4, 5]);
    expect(getPageWindow(10, 10)).toEqual([6, 7, 8, 9, 10]);
    expect(getPageWindow(2, 3)).toEqual([1, 2, 3]);
  });
});

describe('projetos', () => {
  const list = [
    project('Queimando o Bacon', { featured: true }),
    project('Queimando o Bacon Antigo', { cover: '/b.webp' }),
    project('Dra. Solange', { projectType: 'landing', images: ['/s.webp'] }),
  ];

  it('acha pelo nome sem acento, caixa ou pontuação', () => {
    expect(findProjectByName(list, 'dra solange')?.title).toBe('Dra. Solange');
  });

  it('prefere o título exato ao parcial', () => {
    expect(findProjectByName(list, 'Queimando o Bacon Antigo')).toBe(list[1]);
  });

  it('não casa com busca vazia ou desconhecida', () => {
    expect(findProjectByName(list, '!!!')).toBeUndefined();
    expect(findProjectByName(list, 'inexistente')).toBeUndefined();
  });

  it('o link da home leva de volta ao mesmo projeto', () => {
    const { searchParams } = new URL(getProjectHref(list[2]), 'https://x.com');
    expect(findProjectByName(list, searchParams.get('project') ?? '')).toBe(
      list[2],
    );
  });

  it('separa destaques e põe os que têm capa na frente', () => {
    const { featured, others } = groupProjects(list, 'all');
    expect(featured).toEqual([list[0]]);
    expect(others).toEqual([list[1], list[2]]);
  });

  it('filtra e conta por tipo', () => {
    expect(groupProjects(list, 'landing').others).toEqual([list[2]]);
    expect(countByFilter(list, 'all')).toBe(3);
    expect(countByFilter(list, 'saas')).toBe(2);
  });
});

describe('groupByWeek', () => {
  it('começa uma coluna nova a cada domingo', () => {
    // 2026-01-02 é sexta-feira
    const days = [2, 3, 4, 5].map(
      day => ({ date: `2026-01-0${day}` } as ContributionDay),
    );
    expect(groupByWeek(days).map(week => week.length)).toEqual([2, 2]);
  });

  it('aceita lista vazia', () => {
    expect(groupByWeek([])).toEqual([]);
  });
});

describe('splitTitle', () => {
  it('separa o cargo da empresa', () => {
    expect(splitTitle('Desenvolvedor: CodoTech')).toEqual({
      main: 'Desenvolvedor: ',
      accent: 'CodoTech',
    });
    expect(splitTitle('FATEC')).toEqual({ main: 'FATEC', accent: '' });
  });
});

describe('getDaysUntilLaunch', () => {
  it('pula para o ano seguinte depois de 10 de julho', () => {
    expect(getDaysUntilLaunch(new Date(2026, 6, 9))).toBe(1);
    expect(getDaysUntilLaunch(new Date(2026, 6, 11))).toBe(364);
  });
});
