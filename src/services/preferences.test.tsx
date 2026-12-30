import { loadPreferences, savePreferences } from './accessibility.service';
import { hasAnsweredConsent, saveConsent } from './consent.service';

describe('preferências salvas', () => {
  it('guarda e lê a acessibilidade', () => {
    savePreferences({ largeText: true, reduceAnimations: false });
    expect(loadPreferences()).toEqual({
      largeText: true,
      reduceAnimations: false,
    });
  });

  it('volta ao padrão se o valor estiver corrompido', () => {
    localStorage.setItem('@Portfolio:accessibility', '{oops');
    expect(loadPreferences().largeText).toBe(false);
  });

  it('avisa o Analytics da escolha de cookies', () => {
    const gtag = vi.fn();
    Object.assign(window, { gtag });
    expect(hasAnsweredConsent()).toBe(false);

    saveConsent('denied');

    expect(hasAnsweredConsent()).toBe(true);
    expect(gtag).toHaveBeenCalledWith('consent', 'update', {
      analytics_storage: 'denied',
    });
  });
});
