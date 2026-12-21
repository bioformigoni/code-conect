import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Text } from './Text'

describe('Text', () => {
  it('renders its content as a paragraph', () => {
    render(<Text>Boas-vindas! Faça seu login.</Text>)
    const text = screen.getByText('Boas-vindas! Faça seu login.')
    expect(text.tagName).toBe('P')
  })

  it('renders every variant', () => {
    render(
      <>
        <Text variant="lead">lead</Text>
        <Text variant="muted">muted</Text>
        <Text variant="caption">caption</Text>
      </>,
    )
    expect(screen.getByText('lead')).toBeInTheDocument()
    expect(screen.getByText('muted')).toBeInTheDocument()
    expect(screen.getByText('caption')).toBeInTheDocument()
  })
})
