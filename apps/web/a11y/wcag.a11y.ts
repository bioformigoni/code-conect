import { expect, test, type Page } from '@playwright/test'
import { openScreen, screens, submitEmpty } from './screens.ts'

// WCAG A/AA criteria that axe doesn't check.

const focusable = 'a[href], button:not([disabled]), input:not([disabled])'

/** Texts that leave the viewport sideways or are cut by an `overflow` ancestor. */
function findCutTexts(page: Page) {
  return page.evaluate(() => {
    const cut: string[] = []
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode
      const text = node.textContent?.trim()
      if (!text || !node.parentElement?.checkVisibility()) continue

      const range = document.createRange()
      range.selectNodeContents(node)
      const box = range.getBoundingClientRect()
      let isCut = box.left < -1 || box.right > document.documentElement.clientWidth + 1
      for (let el: Element | null = node.parentElement; el && !isCut; el = el.parentElement) {
        if (el === document.body || getComputedStyle(el).overflow === 'visible') continue
        const clip = el.getBoundingClientRect()
        isCut =
          box.left < clip.left - 1 ||
          box.right > clip.right + 1 ||
          box.top < clip.top - 1 ||
          box.bottom > clip.bottom + 1
      }
      if (isCut) cut.push(text)
    }
    return cut
  })
}

for (const screen of screens) {
  test.describe(`wcag: ${screen.name}`, () => {
    test.beforeEach(({ page }) => openScreen(page, screen))

    test('1.4.10 conteúdo se ajusta à largura, sem corte nem rolagem horizontal', async ({
      page,
    }) => {
      await submitEmpty(page, screen)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect.soft(overflow).toBeLessThanOrEqual(0)
      expect(await findCutTexts(page)).toEqual([])
    })

    test('1.4.12 espaçamento de texto ampliado não corta conteúdo', async ({ page }) => {
      await submitEmpty(page, screen)
      await page.addStyleTag({
        content: `
          * { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
          p { margin-bottom: 2em !important; }
        `,
      })
      expect(await findCutTexts(page)).toEqual([])
    })

    test('2.1.1 e 2.4.3 Tab percorre todos os controles na ordem do conteúdo', async ({ page }) => {
      const total = await page.locator(focusable).count()
      const visited: number[] = []
      for (let i = 0; i < total; i++) {
        await page.keyboard.press('Tab')
        visited.push(
          await page.evaluate(
            (selector) =>
              [...document.querySelectorAll(selector)].indexOf(document.activeElement as Element),
            focusable,
          ),
        )
      }
      expect(visited).toEqual(Array.from({ length: total }, (_, i) => i))
    })

    test('2.4.2 título da página descreve o conteúdo', async ({ page }) => {
      await expect(page).toHaveTitle(screen.topic)
    })

    test('2.4.7 foco do teclado é visível em todos os controles', async ({ page }) => {
      const styles = () =>
        page.locator(focusable).evaluateAll((elements) =>
          elements.map((el) => {
            const s = getComputedStyle(el)
            const outline =
              s.outlineStyle === 'none' ? 'none' : `${s.outlineStyle} ${s.outlineWidth}`
            return `${outline} | ${s.boxShadow}`
          }),
        )
      const names = await page
        .locator(focusable)
        .evaluateAll((elements) =>
          elements.map((el) => el.textContent?.trim() || el.getAttribute('name') || el.tagName),
        )
      const unfocused = await styles()
      const withoutIndicator: string[] = []
      for (const [i, name] of names.entries()) {
        await page.keyboard.press('Tab')
        if ((await styles())[i] === unfocused[i]) withoutIndicator.push(name)
      }
      expect(withoutIndicator).toEqual([])
    })

    test('4.1.3 erros de validação são anunciados ao leitor de tela', async ({ page }) => {
      await submitEmpty(page, screen)
      // Either the focus goes to an invalid field (which reads its description)
      // or the message sits in a live region.
      const announced = await page.evaluate(() => {
        if (document.activeElement?.getAttribute('aria-invalid') === 'true') return true
        const live = '[role="alert"], [role="status"], [aria-live="polite"], [aria-live="assertive"]'
        return [...document.querySelectorAll(live)].some((el) => el.textContent?.trim())
      })
      expect(
        announced,
        'o foco não foi para o campo inválido e não há região live com a mensagem',
      ).toBe(true)
    })
  })
}
