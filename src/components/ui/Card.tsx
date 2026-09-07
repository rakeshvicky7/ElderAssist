import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export default function Card({
  children,
  className,
  hover,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  hover?: boolean
  as?: 'div' | 'section' | 'article' | 'li'
}) {
  return (
    <Tag
      className={cn(
        'rounded-[18px] border border-sand bg-white',
        'shadow-[0_1px_2px_rgba(14,27,26,.04),0_8px_24px_-12px_rgba(14,27,26,.14)]',
        hover &&
          'transition-all duration-300 hover:-translate-y-1 ' +
            'hover:shadow-[0_2px_4px_rgba(14,27,26,.05),0_28px_50px_-22px_rgba(14,27,26,.28)] ' +
            'hover:border-teal-200',
        className
      )}
    >
      {children}
    </Tag>
  )
}
