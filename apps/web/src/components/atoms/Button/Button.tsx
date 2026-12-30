import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../../../lib/cn'

const variants = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  ghost: 'bg-transparent text-text hover:text-primary',
} as const

export interface ButtonProps extends ComponentProps<'button'> {
  variant?: keyof typeof variants
  fullWidth?: boolean
  endIcon?: ReactNode
}

export function Button({
  variant = 'primary',
  fullWidth = false,
  endIcon,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 text-lg font-semibold transition-colors',
        'outline-none focus-visible:ring-2 focus-visible:ring-text focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
        'disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {children}
      {endIcon}
    </button>
  )
}
