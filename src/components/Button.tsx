import type { ReactNode } from 'react'
import { ArrowIcon } from './Icons'

type Props = {
  href: string
  children: ReactNode
  variant?: 'gold' | 'ghost'
  external?: boolean
  icon?: ReactNode
}

export default function Button({ href, children, variant = 'gold', external, icon }: Props) {
  return (
    <a
      className={`btn btn--${variant}`}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {icon}
      <span>{children}</span>
      <ArrowIcon className="btn__arrow" />
    </a>
  )
}
