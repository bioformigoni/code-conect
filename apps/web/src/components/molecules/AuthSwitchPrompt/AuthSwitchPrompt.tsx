import type { ElementType } from 'react'
import { cn } from '../../../lib/cn'
import { Icon, type IconName } from '../../atoms/Icon'
import { Text } from '../../atoms/Text'
import { TextLink, type TextLinkProps } from '../../atoms/TextLink'

const layouts = {
  stacked: 'flex-col items-center gap-2',
  inline: 'flex-col items-start md:flex-row md:items-center md:gap-2',
} as const

export type AuthSwitchPromptProps<T extends ElementType = 'a'> = Omit<
  TextLinkProps<T>,
  'children' | 'variant' | 'className'
> & {
  question: string
  linkLabel: string
  linkIcon?: IconName
  /** `stacked` centres the link under the question; `inline` puts them side by side from `md` up. */
  layout?: keyof typeof layouts
  className?: string
}

export function AuthSwitchPrompt<T extends ElementType = 'a'>({
  question,
  linkLabel,
  linkIcon = 'clipboard',
  layout = 'stacked',
  className,
  ...linkProps
}: AuthSwitchPromptProps<T>) {
  return (
    <div className={cn('flex', layouts[layout], className)}>
      <Text variant={layout === 'inline' ? 'body' : 'caption'}>{question}</Text>
      <TextLink variant="accent" className="min-h-9 gap-3" {...(linkProps as TextLinkProps<T>)}>
        {linkLabel}
        <Icon name={linkIcon} className="size-6" />
      </TextLink>
    </div>
  )
}
