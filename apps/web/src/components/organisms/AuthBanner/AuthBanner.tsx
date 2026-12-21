import type { ComponentProps } from 'react'
import { cn } from '../../../lib/cn'

export interface AuthBannerProps extends Omit<ComponentProps<'img'>, 'src' | 'alt'> {
  src: string
  alt: string
}

export function AuthBanner({ src, alt, className, ...props }: AuthBannerProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={cn('h-full w-full object-cover', className)}
      {...props}
    />
  )
}
