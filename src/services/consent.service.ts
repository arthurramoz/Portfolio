export type ConsentStatus = 'granted' | 'denied';

const STORAGE_KEY = '@Portfolio:cookie-consent';

type Gtag = (
  command: 'consent',
  action: 'update',
  params: { analytics_storage: ConsentStatus },
) => void;

export const hasAnsweredConsent = () =>
  localStorage.getItem(STORAGE_KEY) !== null;

/** Guarda a escolha e avisa o Google Analytics, quando ele está carregado. */
export const saveConsent = (status: ConsentStatus) => {
  localStorage.setItem(STORAGE_KEY, status);
  (window as Window & { gtag?: Gtag }).gtag?.('consent', 'update', {
    analytics_storage: status,
  });
};
