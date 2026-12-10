import { defineConfig } from '@playwright/test';

const widths = [360, 390, 768, 1024, 1440];

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:4321', trace: 'off' },
  webServer: { command: 'npm run preview', url: 'http://localhost:4321/fr/', reuseExistingServer: !process.env.CI },
  projects: widths.map((w) => ({
    name: `w${w}`,
    use: { browserName: 'chromium' as const, viewport: { width: w, height: w < 768 ? 800 : 900 } },
  })),
});
