import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'accent' | 'outline' | 'ghost' | 'danger' | 'dark'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-full ' +
  'transition-all duration-200 active:scale-[.98] disabled:opacity-45 ' +
  'disabled:cursor-not-allowed disabled:active:scale-100 whitespace-nowrap'

const variants: Record<Variant, string> = {
  primary:
    'bg-teal-700 text-white shadow-[0_10px_24px_-12px_rgba(15,76,74,.7)] ' +
    'hover:bg-teal-800 hover:shadow-[0_16px_32px_-14px_rgba(15,76,74,.75)]',
  accent:
    'bg-marigold-400 text-teal-900 shadow-[0_10px_24px_-12px_rgba(232,133,58,.8)] ' +
    'hover:bg-marigold-300',
  outline:
    'border border-teal-700/25 text-teal-700 bg-white/70 hover:bg-teal-50 hover:border-teal-700/45',
  ghost:
    'text-ink-soft hover:bg-teal-50 hover:text-teal-700',
  danger:
    'bg-rose-alert text-white hover:brightness-110 shadow-[0_10px_24px_-12px_rgba(192,57,43,.7)]',
  dark:
    'bg-ink text-cream hover:bg-teal-900',
}

const sizes: Record<Size, string> = {
  sm: 'text-sm px-4 py-2',
  md: 'text-[.95rem] px-6 py-3',
  lg: 'text-base px-8 py-4',
}

interface Common {
  variant?: Variant
  size?: Size
  full?: boolean
  children: ReactNode
  className?: string
}

type ButtonProps = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    to?: undefined
  }

type LinkProps = Common & { to: string; href?: undefined }
type AnchorProps = Common & { href: string; to?: undefined }

export default function Button(
  props: ButtonProps | LinkProps | AnchorProps
) {
  const {
    variant = 'primary',
    size = 'md',
    full,
    children,
    className,
  } = props

  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    full && 'w-full',
    className
  )

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    )
  }

  if ('href' in props && props.href) {
    return (
      <a
        href={props.href}
        className={classes}
        target={props.href.startsWith('http') ? '_blank' : undefined}
        rel="noreferrer"
      >
        {children}
      </a>
    )
  }

  // Strip the presentational props so the rest can go straight onto the
  // DOM node without React warning about unknown attributes.
  const {
    variant: _variant,
    size: _size,
    full: _full,
    children: _children,
    className: _className,
    ...rest
  } = props as ButtonProps
  void [_variant, _size, _full, _children, _className]

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  )
}
