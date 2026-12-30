import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthBanner } from './AuthBanner'

const desktop = { src: '/desktop.webp', srcSet: '/desktop.webp 1x, /desktop@2x.webp 2x', width: 407, height: 628 }
const tablet = { src: '/tablet.webp', srcSet: '/tablet.webp 1x, /tablet@2x.webp 2x', width: 480, height: 415 }
const mobile = { src: '/mobile.webp', srcSet: '/mobile.webp 1x, /mobile@2x.webp 2x', width: 296, height: 360 }

describe('AuthBanner', () => {
  it('renders the banner image with its description, size and priority', () => {
    render(<AuthBanner desktop={desktop} alt="Pessoa programando" />)

    const image = screen.getByRole('img', { name: 'Pessoa programando' })
    expect(image).toHaveAttribute('src', '/desktop.webp')
    expect(image).toHaveAttribute('srcset', '/desktop.webp 1x, /desktop@2x.webp 2x')
    expect(image).toHaveAttribute('width', '407')
    expect(image).toHaveAttribute('height', '628')
    expect(image).toHaveAttribute('fetchpriority', 'high')
  })

  it('offers the smaller crops, each with its own size', () => {
    const { container } = render(
      <AuthBanner desktop={desktop} tablet={tablet} mobile={mobile} alt="Banner" />,
    )
    const sources = [...container.querySelectorAll('source')].map((source) => [
      source.getAttribute('srcset'),
      source.getAttribute('width'),
      source.getAttribute('height'),
    ])
    // The browser picks the first match, so the narrowest one has to come first.
    expect(sources).toEqual([
      ['/mobile.webp 1x, /mobile@2x.webp 2x', '296', '360'],
      ['/tablet.webp 1x, /tablet@2x.webp 2x', '480', '415'],
    ])
  })
})
