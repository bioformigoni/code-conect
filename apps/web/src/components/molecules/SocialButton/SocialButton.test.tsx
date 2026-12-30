import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SocialButton } from './SocialButton'

describe('SocialButton', () => {
  it('is named by its label and calls onClick', async () => {
    const onClick = vi.fn()
    render(
      <SocialButton
        label="Github"
        iconSrc="/github.png"
        iconWidth={33}
        iconHeight={32}
        onClick={onClick}
      />,
    )

    await userEvent.click(screen.getByRole('button', { name: 'Github' }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('reserves the space of the icon', () => {
    const { container } = render(
      <SocialButton label="Github" iconSrc="/github.png" iconWidth={33} iconHeight={32} />,
    )
    const icon = container.querySelector('img')
    expect(icon).toHaveAttribute('width', '33')
    expect(icon).toHaveAttribute('height', '32')
  })
})
