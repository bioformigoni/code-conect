import { expect, type Page } from '@playwright/test'

export interface Screen {
  name: string
  path: string
  /** Word the page title must contain to describe the page (WCAG 2.4.2). */
  topic: RegExp
  submitLabel: string
  /** Fills every field with valid values. */
  fill: (page: Page) => Promise<void>
}

/** Every route of the app. Add new pages here so the whole suite covers them. */
export const screens: Screen[] = [
  {
    name: 'login',
    path: '/login',
    topic: /login|entrar/i,
    submitLabel: 'Login',
    fill: async (page) => {
      await page.getByLabel('Email ou usuário').fill('usuario123')
      await page.getByLabel('Senha', { exact: true }).fill('segredo')
      await page.getByLabel('Lembrar-me').check()
    },
  },
  {
    name: 'cadastro',
    path: '/cadastro',
    topic: /cadastro|criar conta/i,
    submitLabel: 'Cadastrar',
    fill: async (page) => {
      await page.getByLabel('Nome', { exact: true }).fill('Maria Silva')
      await page.getByLabel('Email', { exact: true }).fill('maria@example.com')
      await page.getByLabel('Senha', { exact: true }).fill('segredo')
      await page.getByLabel('Lembrar-me').check()
    },
  },
]

export async function openScreen(page: Page, screen: Screen) {
  await page.goto(screen.path)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
}

export async function submitEmpty(page: Page, screen: Screen) {
  await page.getByRole('button', { name: screen.submitLabel, exact: true }).click()
  await expect(page.locator('[aria-invalid="true"]').first()).toBeVisible()
}
