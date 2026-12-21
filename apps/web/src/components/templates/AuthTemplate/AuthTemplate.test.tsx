import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthTemplate } from './AuthTemplate'

describe('AuthTemplate', () => {
  it('places the banner, the form and the footer inside the main region', () => {
    render(
      <AuthTemplate banner={<img src="/banner.png" alt="Banner" />} footer={<p>Rodapé</p>}>
        <form aria-label="Formulário" />
      </AuthTemplate>,
    )

    const main = screen.getByRole('main')
    expect(main).toContainElement(screen.getByRole('img', { name: 'Banner' }))
    expect(main).toContainElement(screen.getByRole('form', { name: 'Formulário' }))
    expect(main).toContainElement(screen.getByText('Rodapé'))
  })

  it('renders without a footer', () => {
    render(
      <AuthTemplate banner={<img src="/banner.png" alt="Banner" />}>
        <p>Conteúdo</p>
      </AuthTemplate>,
    )
    expect(screen.getByText('Conteúdo')).toBeInTheDocument()
  })
})
