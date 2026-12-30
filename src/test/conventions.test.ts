import { readFileSync } from 'node:fs';
import { darkTheme, lightTheme } from '@/styles/theme';
import { fontSizes } from '@/styles/tokens';
import { listFiles } from './files';

/**
 * Regras de front-end do projeto, conferidas no código-fonte. Se um teste
 * falhar, a lista mostra o arquivo e a linha a corrigir.
 */
const MAX_LINES = 300;

const sources = listFiles('src', /\.tsx?$/)
  .filter(file => !file.includes('.test.') && !file.startsWith('src/test/'))
  .map(file => ({ file, lines: readFileSync(file, 'utf8').split('\n') }));

const outsideTheme = sources.filter(
  ({ file }) => !/^src\/styles\/(theme|tokens)\.ts$/.test(file),
);

const find = (pattern: RegExp, files = sources) =>
  files.flatMap(({ file, lines }) =>
    lines.flatMap((line, index) =>
      pattern.test(line) ? [`${file}:${index + 1} ${line.trim()}`] : [],
    ),
  );

/** Contraste WCAG entre duas cores hexadecimais. */
const contrast = (first: string, second: string) => {
  const luminance = (hex: string) => {
    const full = hex.length === 4 ? hex.replace(/[^#]/g, '$&$&') : hex;
    const [r, g, b] = [1, 3, 5].map(start => {
      const value = parseInt(full.slice(start, start + 2), 16) / 255;
      return value <= 0.04045
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [light, dark] = [luminance(first), luminance(second)].sort(
    (a, b) => b - a,
  );
  return (light + 0.05) / (dark + 0.05);
};

describe('regras do código', () => {
  it('encontra os arquivos do projeto', () => {
    expect(sources.length).toBeGreaterThan(80);
  });

  it(`nenhum arquivo passa de ${MAX_LINES} linhas`, () => {
    const long = sources
      .filter(({ lines }) => lines.length > MAX_LINES)
      .map(({ file, lines }) => `${file} (${lines.length})`);
    expect(long).toEqual([]);
  });

  it.each([
    [
      'efeitos de hover',
      /:hover|whileHover|onMouse(Enter|Over)|onPointerEnter/,
    ],
    ['sublinhado', /text-decoration(-line)?:\s*underline/],
    [
      'borda de destaque lateral',
      /border-(left|right)(-width)?:\s*([2-9]|\d{2,})px/,
    ],
    ['transition: all', /transition:\s*all/],
    ['outline removido no componente', /outline:\s*(none|0)\b/],
  ])('não usa %s', (_, pattern) => {
    expect(find(pattern)).toEqual([]);
  });

  it('cores vêm do tema', () => {
    const color = /(?<!&)#[0-9a-f]{3,8}\b|rgba?\(/i;
    expect(find(color, outsideTheme)).toEqual([]);
  });

  it('tamanhos de fonte vêm do tema', () => {
    const literal = /font-size:\s*[\d.]|fontSize:/;
    const allowed = 'src/styles/global.ts'; // 120% da opção "textos grandes"
    expect(
      find(
        literal,
        outsideTheme.filter(({ file }) => file !== allowed),
      ),
    ).toEqual([]);
  });

  it('breakpoints vêm do tema', () => {
    const allowed = ['src/styles/lite.ts', 'src/styles/global.ts'];
    expect(
      find(
        /@media[^$]*\d+px/,
        outsideTheme.filter(({ file }) => !allowed.includes(file)),
      ),
    ).toEqual([]);
  });

  it('componentes leem os dados pelos serviços', () => {
    const readers = sources.filter(
      ({ file }) => !file.startsWith('src/services/'),
    );
    expect(find(/@\/mock\/|\bfetch\(/, readers)).toEqual([]);
  });
});

describe('tema', () => {
  it('nenhum texto fica abaixo de 14px', () => {
    const rem = Object.values(fontSizes)
      .filter(size => size.endsWith('rem'))
      .map(parseFloat);
    expect(Math.min(...rem)).toBeGreaterThanOrEqual(0.875);
  });

  it.each([
    ['claro', lightTheme, '#ffffff'],
    ['escuro', darkTheme, darkTheme.colors.cardBg],
  ])('texto do tema %s tem contraste AA', (_, { colors }, background) => {
    const low = (['title', 'subtitle', 'accentText'] as const).filter(
      name => contrast(colors[name], background) < 4.5,
    );
    expect(low).toEqual([]);
  });
});
