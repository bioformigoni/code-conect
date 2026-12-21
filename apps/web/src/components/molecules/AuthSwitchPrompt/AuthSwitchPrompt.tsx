import type { ElementType } from 'react'
import { cn } from '../../../lib/cn'
import { Icon, type IconName } from '../../atoms/Icon'
import { Text } from '../../atoms/Text'
import { TextLink, type TextLinkProps } from '../../atoms/TextLink'

export type AuthSwitchPromptProps<T extends ElementType = 'a'> = Omit<
  TextLinkProps<T>,
  'children' | 'variant' | 'className'
> & {
  question: string
  linkLabel: string
  linkIcon?: IconName
  className?: string
}

export function AuthSwitchPrompt<T extends ElementType = 'a'>({
  question,
  linkLabel,
  linkIcon = 'clipboard',
  className,
  ...linkProps
}: AuthSwitchPromptProps<T>) {
  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <Text variant="caption">{question}</Text>
      <TextLink variant="accent" {...(linkProps as TextLinkProps<T>)}>
        {linkLabel}
        <Icon name={linkIcon} />
      </TextLink>
    </div>
  )
}
