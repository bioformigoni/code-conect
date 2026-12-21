import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthBanner } from './AuthBanner'

describe('AuthBanner', () => {
  it('renders the banner image with its description', () => {
    render(<AuthBanner src="/banner-login.png" alt="Pessoa programando" />)
    expect(screen.getByRole('img', { name: 'Pessoa programando' })).toHaveAttribute(
      'src',
      '/banner-login.png',
    )
  })
})
