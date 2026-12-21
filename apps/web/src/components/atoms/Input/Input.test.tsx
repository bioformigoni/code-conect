import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Input } from './Input'

describe('Input', () => {
  it('reports what the user types', async () => {
    const onChange = vi.fn()
    render(<Input aria-label="Usuário" onChange={onChange} />)

    await userEvent.type(screen.getByRole('textbox', { name: 'Usuário' }), 'ana')

    expect(screen.getByRole('textbox', { name: 'Usuário' })).toHaveValue('ana')
    expect(onChange).toHaveBeenCalledTimes(3)
  })

  it('is not marked invalid by default', () => {
    render(<Input aria-label="Usuário" />)
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
  })

  it('is marked invalid when invalid is set', () => {
    render(<Input aria-label="Usuário" invalid />)
    expect(screen.getByRole('textbox')).toBeInvalid()
  })

  it('cannot be typed into when disabled', async () => {
    render(<Input aria-label="Usuário" disabled />)
    await userEvent.type(screen.getByRole('textbox'), 'ana')
    expect(screen.getByRole('textbox')).toHaveValue('')
  })
})
