import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthSwitchPrompt } from './AuthSwitchPrompt'

describe('AuthSwitchPrompt', () => {
  it('shows the question and a link to the other auth page', () => {
    render(
      <AuthSwitchPrompt
        question="Ainda não tem conta?"
        linkLabel="Crie seu cadastro!"
        href="/cadastro"
      />,
    )

    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute(
      'href',
      '/cadastro',
    )
  })

  it('shows the question and the link in the inline layout', () => {
    render(
      <AuthSwitchPrompt
        layout="inline"
        question="Já tem conta?"
        linkLabel="Faça seu login!"
        linkIcon="login"
        href="/login"
      />,
    )

    expect(screen.getByText('Já tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Faça seu login!' })).toHaveAttribute('href', '/login')
  })
})
