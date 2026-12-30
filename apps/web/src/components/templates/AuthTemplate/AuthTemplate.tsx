import type { ReactNode } from 'react'

export interface AuthTemplateProps {
  /** Image shown above the form, or on the left column from `lg` up. */
  banner: ReactNode
  /** The main form. */
  children: ReactNode
  /** Content under the form, e.g. social login and the link to the other auth page. */
  footer?: ReactNode
}

export function AuthTemplate({ banner, children, footer }: AuthTemplateProps) {
  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-page px-4 py-14 md:py-20 lg:py-8">
      <img
        src="/chain.svg"
        alt=""
        width={407}
        height={487}
        className="pointer-events-none absolute top-0 left-0 h-auto w-19 md:w-72 lg:-top-2 lg:left-36 lg:w-102"
      />
      <img
        src="/chain.svg"
        alt=""
        width={407}
        height={487}
        className="pointer-events-none absolute right-0 bottom-0 h-auto w-19 md:bottom-14 md:w-72 lg:right-36 lg:bottom-0 lg:w-102"
      />

      <main className="relative flex w-full max-w-md flex-col gap-8 rounded-2xl bg-surface px-4 py-8 ring-1 ring-page md:max-w-162 md:rounded-4xl md:px-15 md:py-14 lg:max-w-249 lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:px-20">
        <div className="mx-auto w-full md:max-w-120 lg:mx-0 lg:max-w-102">{banner}</div>

        <div className="mx-auto flex w-full flex-col gap-8 md:max-w-120 lg:mx-0 lg:max-w-102 lg:px-8">
          {children}
          {footer && <div className="flex flex-col gap-6">{footer}</div>}
        </div>
      </main>
    </div>
  )
}
