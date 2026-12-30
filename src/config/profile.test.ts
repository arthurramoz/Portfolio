import { getExperienceLabel, getExperienceYears } from './profile';

describe('tempo de experiência', () => {
  it('conta só os anos completos desde outubro de 2024', () => {
    expect(getExperienceYears(new Date(2025, 8, 30))).toBe(0);
    expect(getExperienceYears(new Date(2025, 9, 1))).toBe(1);
    expect(getExperienceYears(new Date(2026, 11, 30))).toBe(2);
  });

  it('nunca fica negativo', () => {
    expect(getExperienceYears(new Date(2020, 0, 1))).toBe(0);
  });

  it('mostra o rótulo com "+"', () => {
    expect(getExperienceLabel(new Date(2026, 11, 30))).toBe('2+');
  });
});
