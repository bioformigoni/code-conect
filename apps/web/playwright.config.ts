import { defineConfig } from '@playwright/test'

const port = 4174

// Accessibility suite (WCAG 2.2 AA). It needs a real browser: contrast, target
// size, reflow and visible focus can't be measured in jsdom.
export default defineConfig({
  testDir: './a11y',
  // Not `*.spec.ts`/`*.test.ts`, so Vitest doesn't pick these files up.
  testMatch: '**/*.a11y.ts',
  forbidOnly: Boolean(process.env.CI),
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['json', { outputFile: 'test-results/a11y.json' }],
  ],
  use: { baseURL: `http://localhost:${port}`, locale: 'pt-BR' },
  projects: [
    // 320px is the width WCAG 1.4.10 (Reflow) requires.
    { name: 'mobile', use: { browserName: 'chromium', viewport: { width: 320, height: 640 } } },
    { name: 'tablet', use: { browserName: 'chromium', viewport: { width: 768, height: 1024 } } },
    { name: 'desktop', use: { browserName: 'chromium', viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: `pnpm exec vite build && pnpm exec vite preview --port ${port} --strictPort`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
  },
})
