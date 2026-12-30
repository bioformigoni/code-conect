import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type Page, type TestInfo } from '@playwright/test'
import { openScreen, screens, submitEmpty } from './screens.ts'

// Levels A and AA of WCAG 2.0, 2.1 and 2.2.
const wcagAA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']

async function expectNoViolations(page: Page, testInfo: TestInfo) {
  // Let colour transitions finish, or contrast is measured mid-animation.
  await page.evaluate(() => Promise.allSettled(document.getAnimations().map((a) => a.finished)))

  const results = await new AxeBuilder({ page })
    .options({
      runOnly: { type: 'tag', values: wcagAA },
      // WCAG 2.5.8 (AA in 2.2); axe ships it disabled.
      rules: { 'target-size': { enabled: true } },
    })
    .analyze()

  await testInfo.attach('axe-results', {
    body: JSON.stringify(results, null, 2),
    contentType: 'application/json',
  })

  // What axe couldn't decide needs a human; show it without failing the test.
  for (const { id, help, nodes } of results.incomplete) {
    testInfo.annotations.push({
      type: 'revisão manual',
      description: `${id}: ${help} (${nodes.map((n) => n.target.join(' ')).join(', ')})`,
    })
  }

  const violations = results.violations.map(({ id, impact, help, tags, nodes }) => ({
    rule: id,
    impact,
    help,
    criteria: tags.filter((tag) => /^wcag\d{3,}$/.test(tag)),
    elements: nodes.map((n) => `${n.target.join(' ')} - ${n.failureSummary}`),
  }))
  expect(violations).toEqual([])
}

for (const screen of screens) {
  test.describe(`axe: ${screen.name}`, () => {
    test.beforeEach(({ page }) => openScreen(page, screen))

    test('estado inicial', async ({ page }, testInfo) => {
      await expectNoViolations(page, testInfo)
    })

    test('formulário com erros', async ({ page }, testInfo) => {
      await submitEmpty(page, screen)
      await expectNoViolations(page, testInfo)
    })

    test('formulário preenchido', async ({ page }, testInfo) => {
      await screen.fill(page)
      await expectNoViolations(page, testInfo)
    })
  })
}

test('axe: rota inexistente', async ({ page }, testInfo) => {
  await page.goto('/rota-inexistente')
  await expect(page.locator('#root')).not.toBeEmpty()
  await expectNoViolations(page, testInfo)
})
