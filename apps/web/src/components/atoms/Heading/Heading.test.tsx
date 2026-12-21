import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Heading } from './Heading'

describe('Heading', () => {
  it('renders a level 1 heading by default', () => {
    render(<Heading>Login</Heading>)
    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
  })

  it('renders the requested level', () => {
    render(<Heading level={2}>Cadastro</Heading>)
    expect(screen.getByRole('heading', { level: 2, name: 'Cadastro' })).toBeInTheDocument()
  })
})
