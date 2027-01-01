import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PLATFORM_LOGOS } from '@/config/courses';
import { CONTENT_ICONS, SKILL_ICONS } from '@/config/icons';
import en from '@/locales/en.json';
import es from '@/locales/es.json';
import fr from '@/locales/fr.json';
import pt from '@/locales/pt.json';
import ru from '@/locales/ru.json';
import {
  getCaseStudies,
  getCourses,
  getSkills,
  getTimeline,
  getVersions,
} from '@/services/content.service';
import { getProjects } from '@/services/projects.service';
import { listFiles } from '@/test/files';
import { COVER_WIDTHS, getCoverFile, hasReadySizes } from '@/utils/coverSize';

const PUBLIC = join(process.cwd(), 'public');
const dictionaries: Record<string, Record<string, string>> = { en, es, fr, ru };
const ptKeys = Object.keys(pt).sort();

describe('traduções', () => {
  it.each(Object.keys(dictionaries))(
    '%s tem as mesmas chaves do português, todas preenchidas',
    code => {
      const dictionary = dictionaries[code];
      expect(Object.keys(dictionary).sort()).toEqual(ptKeys);
      expect(ptKeys.filter(key => !dictionary[key].trim())).toEqual([]);
    },
  );

  it('toda chave usada no código existe', () => {
    const used = listFiles('src', /\.tsx?$/)
      .filter(file => !file.includes('.test.'))
      .flatMap(file =>
        Array.from(
          readFileSync(file, 'utf8').matchAll(/\bt\(\s*'([^']+)'/g),
          match => match[1],
        ),
      );

    expect(used.length).toBeGreaterThan(50);
    expect(used.filter(key => !(key in pt))).toEqual([]);
  });

  it('toda chave citada nos dados existe', async () => {
    const data = await Promise.all([
      getProjects(),
      getCaseStudies(),
      getTimeline(),
      getSkills(),
    ]);
    const used = Array.from(
      JSON.stringify(data).matchAll(/"\w*Key":"([^"]+)"/g),
      match => match[1],
    );

    expect(used.length).toBeGreaterThan(50);
    expect(used.filter(key => !(key in pt))).toEqual([]);
  });
});

describe('dados', () => {
  it('toda imagem de projeto existe em public', async () => {
    const images = (await getProjects()).flatMap(
      ({ cover, logo, images: gallery = [], platforms = [] }) => [
        ...(cover ? [cover] : []),
        ...(logo ? [logo] : []),
        ...gallery,
        ...platforms.flatMap(platform => platform.images ?? []),
      ],
    );

    expect(images.length).toBeGreaterThan(20);
    expect(images.filter(src => !existsSync(join(PUBLIC, src)))).toEqual([]);
  });

  it('toda capa em 4K tem os tamanhos menores em public', async () => {
    const covers = (await getProjects()).flatMap(({ cover }) =>
      cover && hasReadySizes(cover) ? [cover] : [],
    );
    const files = covers.flatMap(src =>
      COVER_WIDTHS.map(width => getCoverFile({ src, width })),
    );

    expect(covers.length).toBeGreaterThan(0);
    expect(files.filter(src => !existsSync(join(PUBLIC, src)))).toEqual([]);
  });

  it('toda plataforma de curso tem logo em public', async () => {
    const platforms = new Set((await getCourses()).map(c => c.platform));
    const missing = Array.from(platforms).filter(
      name =>
        !PLATFORM_LOGOS[name] ||
        !existsSync(join(PUBLIC, PLATFORM_LOGOS[name])),
    );
    expect(missing).toEqual([]);
  });

  it('todo ícone citado nos dados está cadastrado', async () => {
    const skills = (await getSkills()).flatMap(row => row.skills);
    expect(skills.filter(({ icon }) => !SKILL_ICONS[icon])).toEqual([]);

    const content = [...(await getCaseStudies()), ...(await getTimeline())];
    expect(content.filter(({ icon }) => icon && !CONTENT_ICONS[icon])).toEqual(
      [],
    );
  });

  it('versões em ordem, com data válida e resumo em português', async () => {
    const versions = await getVersions();
    const dates = versions.map(({ date }) => date);

    expect(dates).toEqual([...dates].sort().reverse());
    versions.forEach(({ date, highlights }) => {
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(highlights.pt.length).toBeGreaterThan(0);
    });
  });

  it('todo mock tem um serviço que o carrega', () => {
    const services = listFiles('src/services', /\.service\.ts$/)
      .map(file => readFileSync(file, 'utf8'))
      .join('');
    const orphans = readdirSync('src/mock')
      .filter(file => file.endsWith('.json'))
      .filter(file => !services.includes(`@/mock/${file}`));
    expect(orphans).toEqual([]);
  });
});
