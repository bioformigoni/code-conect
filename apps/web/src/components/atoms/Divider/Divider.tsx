import type { ComponentProps } from 'react'
import { cn } from '../../../lib/cn'

export interface DividerProps extends Omit<ComponentProps<'div'>, 'children'> {
  label?: string
}

export function Divider({ label, className, ...props }: DividerProps) {
  if (!label) {
    return <hr className={cn('border-text-muted', className)} />
  }

  return (
    <div className={cn('flex items-center gap-4', className)} {...props}>
      <span aria-hidden="true" className="h-px flex-1 bg-text-muted" />
      <span className="text-sm text-text">{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-text-muted" />
    </div>
  )
}
