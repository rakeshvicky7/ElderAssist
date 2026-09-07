import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export function Section({
  children,
  className,
  id,
  tone = 'cream',
}: {
  children: ReactNode
  className?: string
  id?: string
  tone?: 'cream' | 'white' | 'deep' | 'teal'
}) {
  const tones = {
    cream: 'bg-cream',
    white: 'bg-white',
    deep: 'bg-cream-deep',
    teal: 'bg-teal-800 text-cream',
  }
  return (
    <section
      id={id}
      className={cn('py-20 sm:py-28', tones[tone], className)}
    >
      <div className="container-x">{children}</div>
    </section>
  )
}

export function SectionHead({
  eyebrow,
  title,
  body,
  align = 'left',
  light,
}: {
  eyebrow?: string
  title: ReactNode
  body?: ReactNode
  align?: 'left' | 'center'
  light?: boolean
}) {
  return (
    <div
      data-reveal
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center'
      )}
    >
      {eyebrow && (
        <p className={cn('eyebrow', light && 'text-marigold-300')}>{eyebrow}</p>
      )}
      <h2
        className={cn(
          'mt-3 text-[2.1rem] leading-[1.1] sm:text-[2.9rem]',
          light ? 'text-cream' : 'text-ink'
        )}
      >
        {title}
      </h2>
      {body && (
        <p
          className={cn(
            'mt-5 text-[1.06rem] leading-relaxed',
            light ? 'text-cream/75' : 'text-ink-soft'
          )}
        >
          {body}
        </p>
      )}
    </div>
  )
}
