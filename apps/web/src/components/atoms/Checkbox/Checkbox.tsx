import type { ComponentProps } from 'react'
import { cn } from '../../../lib/cn'

export interface CheckboxProps extends Omit<ComponentProps<'input'>, 'type'> {
  label: string
}

export function Checkbox({ label, className, ...props }: CheckboxProps) {
  return (
    <label
      className={cn(
        'inline-flex cursor-pointer items-center gap-2 text-sm text-text-muted',
        className,
      )}
    >
      <span className="relative inline-grid size-6 place-items-center">
        <input
          type="checkbox"
          className="peer size-6 cursor-pointer appearance-none rounded border border-text-muted outline-none checked:border-primary focus-visible:ring-2 focus-visible:ring-primary"
          {...props}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute hidden size-4 text-primary peer-checked:block"
        >
          <path d="M3 8.5 6.5 12 13 4.5" />
        </svg>
      </span>
      {label}
    </label>
  )
}
