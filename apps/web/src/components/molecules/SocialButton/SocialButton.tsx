import type { ComponentProps } from 'react'
import { cn } from '../../../lib/cn'

export interface SocialButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  label: string
  iconSrc: string
}

export function SocialButton({ label, iconSrc, type = 'button', className, ...props }: SocialButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'flex cursor-pointer flex-col items-center gap-1 rounded p-1 text-sm text-text transition-colors hover:text-primary',
        'outline-none focus-visible:ring-2 focus-visible:ring-primary',
        className,
      )}
      {...props}
    >
      <img src={iconSrc} alt="" className="size-8 object-contain" />
      {label}
    </button>
  )
}
