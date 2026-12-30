import { defineConfig, devices } from '@playwright/test';

const PORT = 3200;
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 4,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    // PW_CHANNEL=chrome (ou msedge) usa o navegador já instalado na máquina
    channel: process.env.PW_CHANNEL,
    locale: 'pt-BR',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  // Testa o build de produção: rode `yarn build` antes
  webServer: {
    command: `yarn start -p ${PORT}`,
    url: `${baseURL}/home`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
