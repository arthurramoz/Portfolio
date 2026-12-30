import { readdirSync } from 'node:fs';
import { join, sep } from 'node:path';

/** Caminhos (com "/") dos arquivos de uma pasta que casam com o padrão. */
export const listFiles = (directory: string, pattern: RegExp) =>
  readdirSync(directory, { recursive: true, encoding: 'utf8' })
    .filter(file => pattern.test(file))
    .map(file => join(directory, file).split(sep).join('/'));
