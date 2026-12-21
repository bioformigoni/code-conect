import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Login</Button>)

    await userEvent.click(screen.getByRole('button', { name: 'Login' }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('defaults to type="button" so it never submits forms by accident', () => {
    render(<Button>Login</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })

  it('renders the end icon next to the label', () => {
    render(<Button endIcon={<span>→</span>}>Login</Button>)
    expect(screen.getByRole('button', { name: /^login/i })).toHaveTextContent('Login→')
  })

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn()
    render(
      <Button variant="ghost" disabled onClick={onClick}>
        Login
      </Button>,
    )

    await userEvent.click(screen.getByRole('button'))

    expect(screen.getByRole('button')).toBeDisabled()
    expect(onClick).not.toHaveBeenCalled()
  })
})
