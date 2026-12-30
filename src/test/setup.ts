import '@testing-library/jest-dom/vitest';

/** O jsdom não implementa estas APIs do navegador. */
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  }),
});

const noop = () => undefined;
const createObserverStub = () => ({
  observe: noop,
  unobserve: noop,
  disconnect: noop,
  takeRecords: () => [],
});

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: vi.fn(createObserverStub),
});

window.scrollTo = () => undefined;

afterEach(() => {
  localStorage.clear();
  window.history.replaceState(null, '', '/');
});
