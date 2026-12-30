export interface AccessibilityPreferences {
  largeText: boolean;
  reduceAnimations: boolean;
}

const STORAGE_KEY = '@Portfolio:accessibility';

export const DEFAULT_PREFERENCES: AccessibilityPreferences = {
  largeText: false,
  reduceAnimations: false,
};

/** Preferências salvas; valor ausente ou corrompido volta ao padrão. */
export const loadPreferences = (): AccessibilityPreferences => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    return {
      largeText: Boolean(saved.largeText),
      reduceAnimations: Boolean(saved.reduceAnimations),
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
};

export const savePreferences = (preferences: AccessibilityPreferences) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
