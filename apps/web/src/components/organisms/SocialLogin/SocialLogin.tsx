import { cn } from '../../../lib/cn'
import { Divider } from '../../atoms/Divider'
import { SocialButton } from '../../molecules/SocialButton'

export interface SocialProvider {
  id: string
  label: string
  iconSrc: string
}

export interface SocialLoginProps {
  providers: SocialProvider[]
  onSelect: (providerId: string) => void
  label?: string
  className?: string
}

export function SocialLogin({
  providers,
  onSelect,
  label = 'ou entre com outras contas',
  className,
}: SocialLoginProps) {
  return (
    <section aria-label={label} className={cn('flex flex-col gap-4', className)}>
      <Divider label={label} />
      <ul className="flex justify-center gap-6">
        {providers.map((provider) => (
          <li key={provider.id}>
            <SocialButton
              label={provider.label}
              iconSrc={provider.iconSrc}
              onClick={() => onSelect(provider.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
