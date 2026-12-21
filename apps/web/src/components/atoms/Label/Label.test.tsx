import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Label } from './Label'

describe('Label', () => {
  it('labels the associated control', () => {
    render(
      <>
        <Label htmlFor="user">Email ou usuário</Label>
        <input id="user" />
      </>,
    )
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
  })
})
