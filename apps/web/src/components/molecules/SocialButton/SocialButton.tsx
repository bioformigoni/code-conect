import type { ComponentProps } from 'react'
import { cn } from '../../../lib/cn'

export interface SocialButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  label: string
  iconSrc: string
  /** Icon size in pixels, so its space is reserved before it loads. */
  iconWidth: number
  iconHeight: number
}

export function SocialButton({
  label,
  iconSrc,
  iconWidth,
  iconHeight,
  type = 'button',
  className,
  ...props
}: SocialButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'flex cursor-pointer flex-col items-center gap-1 rounded text-xs text-text transition-colors hover:text-primary',
        'outline-none focus-visible:ring-2 focus-visible:ring-primary',
        className,
      )}
      {...props}
    >
      <img src={iconSrc} alt="" width={iconWidth} height={iconHeight} />
      {label}
    </button>
  )
}
