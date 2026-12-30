import {
  formatDate,
  formatElapsed,
  formatMonthYear,
  formatNumber,
} from './format';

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

describe('formatElapsed', () => {
  it('soma meses e dias', () => {
    const start = new Date(2026, 0, 14);
    expect(formatElapsed('pt', start, new Date(2026, 11, 30))).toBe(
      '11 meses e 16 dias',
    );
  });

  it('empresta dias do mês anterior', () => {
    const start = new Date(2026, 0, 14);
    expect(formatElapsed('en', start, new Date(2026, 2, 1))).toBe(
      '1 month and 15 days',
    );
  });
});
