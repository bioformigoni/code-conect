import type { ComponentProps } from 'react'
import { cn } from '../../../lib/cn'

const sizes = {
  1: 'text-2xl font-semibold lg:text-3xl',
  2: 'text-2xl font-semibold',
  3: 'text-xl font-medium',
} as const

export interface HeadingProps extends ComponentProps<'h1'> {
  level?: 1 | 2 | 3
}

export function Heading({ level = 1, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const
  return <Tag className={cn('text-text', sizes[level], className)} {...props} />
}
