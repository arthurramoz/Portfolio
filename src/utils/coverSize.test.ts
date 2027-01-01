import { getCoverFile, hasReadySizes } from './coverSize';

const src = '/projects/covers/elementa-4k.webp';

describe('tamanho da capa', () => {
  it.each([
    [384, '/projects/covers/elementa-640.webp'],
    [640, '/projects/covers/elementa-640.webp'],
    [750, '/projects/covers/elementa-828.webp'],
    [1920, '/projects/covers/elementa-2048.webp'],
    [3840, src],
  ])('tela que pede %i px recebe um arquivo igual ou maior', (width, file) => {
    expect(getCoverFile({ src, width })).toBe(file);
  });

  it('só as capas em 4K têm tamanhos prontos', () => {
    expect(hasReadySizes(src)).toBe(true);
    expect(hasReadySizes('/projects/elementa/1.webp')).toBe(false);
  });
});
