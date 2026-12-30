import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App', () => {
  it('redirects the root path to the login page', async () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    expect(await screen.findByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(window.location.pathname).toBe('/login')
  })

  it('navigates between the login and sign-up pages', async () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    await userEvent.click(await screen.findByRole('link', { name: 'Crie seu cadastro!' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Cadastro' })).toBeInTheDocument()
    expect(window.location.pathname).toBe('/cadastro')

    await userEvent.click(screen.getByRole('link', { name: 'Faça seu login!' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
  })
})
