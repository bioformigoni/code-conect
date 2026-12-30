import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { LoginForm } from './LoginForm'

function renderForm(onSubmit = vi.fn()) {
  render(
    <MemoryRouter>
      <LoginForm onSubmit={onSubmit} />
    </MemoryRouter>,
  )
  return onSubmit
}

describe('LoginForm', () => {
  it('renders the heading, fields and actions', () => {
    renderForm()

    expect(screen.getByRole('form', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
    expect(screen.getByRole('checkbox', { name: 'Lembrar-me' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute(
      'href',
      '/recuperar-senha',
    )
  })

  it('submits the typed values', async () => {
    const onSubmit = renderForm()

    await userEvent.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
    await userEvent.click(screen.getByRole('button', { name: /login/i }))

    expect(onSubmit).toHaveBeenCalledWith({
      user: 'usuario123',
      password: 'segredo',
      remember: true,
    })
  })

  it('shows errors and does not submit when fields are empty', async () => {
    const onSubmit = renderForm()

    await userEvent.click(screen.getByRole('button', { name: /login/i }))

    expect(screen.getByLabelText('Email ou usuário')).toHaveAccessibleDescription(
      'Informe seu email ou usuário',
    )
    expect(screen.getByLabelText('Senha')).toHaveAccessibleDescription('Informe sua senha')
    expect(screen.getByLabelText('Email ou usuário')).toHaveFocus()
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
