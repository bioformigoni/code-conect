import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SocialLogin } from './SocialLogin'

const providers = [
  { id: 'github', label: 'Github', iconSrc: '/github.png', iconWidth: 33, iconHeight: 32 },
  { id: 'google', label: 'Gmail', iconSrc: '/gmail.png', iconWidth: 28, iconHeight: 28 },
]

describe('SocialLogin', () => {
  it('lists one button per provider under the divider label', () => {
    render(<SocialLogin providers={providers} onSelect={vi.fn()} />)

    expect(screen.getByRole('region', { name: 'ou entre com outras contas' })).toBeInTheDocument()
    expect(screen.getAllByRole('button')).toHaveLength(2)
  })

  it('reports the chosen provider', async () => {
    const onSelect = vi.fn()
    render(<SocialLogin providers={providers} onSelect={onSelect} />)

    await userEvent.click(screen.getByRole('button', { name: 'Gmail' }))

    expect(onSelect).toHaveBeenCalledWith('google')
  })
})
