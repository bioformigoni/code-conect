import type { ComponentProps } from 'react'
import { cn } from '../../../lib/cn'

export interface BannerCrop {
  src: string
  /** The same crop in every density, e.g. `/a.webp 1x, /a@2x.webp 2x`. */
  srcSet: string
  /** Size of `src`, so the browser reserves the space before the image loads. */
  width: number
  height: number
}

export interface AuthBannerProps
  extends Omit<ComponentProps<'img'>, 'src' | 'srcSet' | 'width' | 'height' | 'alt'> {
  /** Desktop crop, also the fallback when the other crops are not given. */
  desktop: BannerCrop
  /** Crop used below the `lg` breakpoint. */
  tablet?: BannerCrop
  /** Crop used below the `md` breakpoint. */
  mobile?: BannerCrop
  alt: string
}

function sourceProps({ srcSet, width, height }: BannerCrop) {
  return { srcSet, width, height }
}

export function AuthBanner({
  desktop,
  tablet,
  mobile,
  alt,
  className,
  ...props
}: AuthBannerProps) {
  return (
    <picture>
      {/* 48rem and 64rem are Tailwind's `md` and `lg` breakpoints. */}
      {mobile && <source media="(width < 48rem)" {...sourceProps(mobile)} />}
      {tablet && <source media="(width < 64rem)" {...sourceProps(tablet)} />}
      {/* The banner is the largest element of the page, so it loads first.
          `src` comes last: set earlier, some browsers fetch it before the crop. */}
      <img
        alt={alt}
        fetchPriority="high"
        className={cn('h-auto w-full', className)}
        {...sourceProps(desktop)}
        src={desktop.src}
        {...props}
      />
    </picture>
  )
}
