import type { ComponentProps } from 'react'
import { cn } from '../../../lib/cn'

const variants = {
  lead: 'text-xl text-text',
  body: 'text-base text-text',
  muted: 'text-base text-text-muted',
  caption: 'text-sm text-text',
} as const

export interface TextProps extends ComponentProps<'p'> {
  variant?: keyof typeof variants
}

export function Text({ variant = 'body', className, ...props }: TextProps) {
  return <p className={cn(variants[variant], className)} {...props} />
}
