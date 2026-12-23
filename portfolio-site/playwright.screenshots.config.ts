// Review screenshots, not tests: `npm run screenshots` writes a fixed set of pages to
// ../screenshots/<label>/{phone,desktop}/ (the repository root) for a person or a Gemini review.
// See ../docs/screenshots.md.
import { defineConfig } from '@playwright/test';

const URL = 'http://localhost:4175';

export default defineConfig({
  testDir: 'e2e/screenshots',
  testMatch: '*.shots.ts',
  globalSetup: './e2e/screenshots/global-setup.ts',
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: URL,
    trace: 'off',
    locale: 'en-US',
    timezoneId: 'America/New_York',
    colorScheme: 'light',
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
  },
  projects: [
    {
      name: 'phone',
      use: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    },
    {
      name: 'desktop',
      use: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 },
    },
  ],
  // The production build, served as the Docker image serves it. --ignore-lock keeps it in the
  // foreground: Astro otherwise starts it as a background daemon when an AI agent is running it,
  // and Playwright would see the command exit.
  webServer: { command: 'npm run preview -- --port 4175 --ignore-lock', url: URL },
});
