import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { FormField } from './FormField'

describe('FormField', () => {
  it('ties the label to the input and accepts typing', async () => {
    render(<FormField label="Email ou usuário" />)
    const input = screen.getByLabelText('Email ou usuário')

    await userEvent.type(input, 'usuario123')

    expect(input).toHaveValue('usuario123')
    expect(input).toBeValid()
  })

  it('shows the error and marks the input invalid', () => {
    render(<FormField label="Senha" type="password" error="Informe sua senha" />)
    const input = screen.getByLabelText('Senha')

    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription('Informe sua senha')
  })
})
