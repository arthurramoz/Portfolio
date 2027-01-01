import { formatDate, formatMonthYear, formatNumber } from './format';

describe('formatMonthYear', () => {
  it('escreve mês e ano no idioma', () => {
    expect(formatMonthYear('pt', 2026, 7)).toBe('Julho de 2026');
    expect(formatMonthYear('en', 2026, 7)).toBe('July 2026');
  });

  it('mostra só o ano quando não há mês', () => {
    expect(formatMonthYear('pt', 2025)).toBe('2025');
  });
});

describe('formatDate', () => {
  it('não muda o dia por causa do fuso horário', () => {
    expect(formatDate('en', '2026-10-01')).toBe('Oct 1, 2026');
  });
});

describe('formatNumber', () => {
  it('usa o separador do idioma', () => {
    expect(formatNumber('pt', 1793)).toBe('1.793');
    expect(formatNumber('en', 1793)).toBe('1,793');
  });
});
