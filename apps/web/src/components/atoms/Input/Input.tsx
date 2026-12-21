import type { ComponentProps } from 'react'
import { cn } from '../../../lib/cn'

export interface InputProps extends ComponentProps<'input'> {
  invalid?: boolean
}

export function Input({ invalid = false, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        'h-10 w-full rounded bg-field px-4 text-sm text-field-text placeholder:text-field-text/70',
        'outline-none focus-visible:ring-2 focus-visible:ring-primary',
        'disabled:cursor-not-allowed disabled:opacity-60',
        invalid && 'ring-2 ring-danger',
        className,
      )}
      {...props}
    />
  )
}
