import type { ComponentPropsWithoutRef, ElementType } from 'react'
import { cn } from '../../../lib/cn'

const variants = {
  underline: 'text-sm text-text underline underline-offset-2 hover:text-primary',
  accent: 'text-lg text-primary hover:text-primary-hover',
} as const

interface TextLinkOwnProps<T extends ElementType> {
  /** Element or component to render, e.g. a router `Link`. Defaults to `a`. */
  as?: T
  variant?: keyof typeof variants
  className?: string
}

export type TextLinkProps<T extends ElementType = 'a'> = TextLinkOwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof TextLinkOwnProps<T>>

export function TextLink<T extends ElementType = 'a'>({
  as,
  variant = 'underline',
  className,
  ...props
}: TextLinkProps<T>) {
  const Component: ElementType = as ?? 'a'
  return (
    <Component
      className={cn(
        'inline-flex items-center gap-2 rounded transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
