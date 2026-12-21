import type { ReactNode } from 'react'
import { Icon } from '../../atoms/Icon'

export interface AuthTemplateProps {
  /** Image shown on the left column (hidden on small screens). */
  banner: ReactNode
  /** The main form. */
  children: ReactNode
  /** Content centred under the form, e.g. social login and the link to the other auth page. */
  footer?: ReactNode
}

export function AuthTemplate({ banner, children, footer }: AuthTemplateProps) {
  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-page p-4 md:p-8">
      <Icon
        name="chain"
        className="pointer-events-none absolute -top-8 left-0 hidden size-auto h-120 text-decor md:block"
      />
      <Icon
        name="chain"
        className="pointer-events-none absolute right-0 -bottom-16 hidden size-auto h-120 text-decor md:block"
      />

      <main className="relative grid w-full max-w-5xl items-stretch gap-12 rounded-4xl bg-surface px-6 py-10 md:grid-cols-2 md:px-16 md:py-14">
        <div className="hidden overflow-hidden md:block">{banner}</div>

        <div className="mx-auto flex w-full max-w-xs flex-col justify-center gap-8">
          {children}
          {footer && <div className="flex flex-col gap-8">{footer}</div>}
        </div>
      </main>
    </div>
  )
}
