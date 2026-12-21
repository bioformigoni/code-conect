import { render, screen } from '@testing-library/react'
import type { ComponentProps } from 'react'
import { describe, expect, it } from 'vitest'
import { TextLink } from './TextLink'

describe('TextLink', () => {
  it('renders an anchor by default', () => {
    render(<TextLink href="/recuperar-senha">Esqueci a senha</TextLink>)
    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute(
      'href',
      '/recuperar-senha',
    )
  })

  it('renders the component passed in `as` with its props', () => {
    function FakeRouterLink({ to, ...props }: ComponentProps<'a'> & { to: string }) {
      return <a href={`#${to}`} {...props} />
    }

    render(
      <TextLink as={FakeRouterLink} to="/cadastro" variant="accent">
        Crie seu cadastro!
      </TextLink>,
    )

    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute(
      'href',
      '#/cadastro',
    )
  })
})
