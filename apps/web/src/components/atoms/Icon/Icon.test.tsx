import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Icon } from './Icon'

describe('Icon', () => {
  it('is hidden from assistive technology by default', () => {
    const { container } = render(<Icon name="arrow-right" />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('is announced as an image when it has a title', () => {
    render(<Icon name="clipboard" title="Cadastro" />)
    expect(screen.getByRole('img', { name: 'Cadastro' })).toBeInTheDocument()
  })
})
