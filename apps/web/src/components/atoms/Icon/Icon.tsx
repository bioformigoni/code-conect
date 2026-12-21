import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../../../lib/cn'

const icons = {
  'arrow-right': {
    viewBox: '0 0 24 24',
    content: (
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  clipboard: {
    viewBox: '0 0 24 24',
    content: (
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M9 2a1 1 0 0 0-1 1v1H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V3a1 1 0 0 0-1-1H9Zm1 2h4v2h-4V4ZM8 10h8v2H8v-2Zm0 4h8v2H8v-2Zm0 4h5v2H8v-2Z"
      />
    ),
  },
  chain: {
    viewBox: '0 0 100 130',
    content: (
      <g fill="none" stroke="currentColor" strokeWidth="10">
        <rect x="7" y="40" width="44" height="83" rx="22" />
        <rect x="49" y="7" width="44" height="83" rx="22" />
      </g>
    ),
  },
} satisfies Record<string, { viewBox: string; content: ReactNode }>

export type IconName = keyof typeof icons

export interface IconProps extends Omit<ComponentProps<'svg'>, 'children' | 'viewBox'> {
  name: IconName
  /** Gives the icon an accessible name; without it the icon is decorative. */
  title?: string
}

export function Icon({ name, title, className, ...props }: IconProps) {
  const { viewBox, content } = icons[name]
  return (
    <svg
      viewBox={viewBox}
      className={cn('size-5 shrink-0', className)}
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      {...props}
    >
      {content}
    </svg>
  )
}
