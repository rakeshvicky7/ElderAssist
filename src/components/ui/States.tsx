import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import Button from './Button'

export function Skeleton({ className = 'h-4 w-full' }: { className?: string }) {
  return <div className={`ea-skeleton rounded-lg ${className}`} />
}

export function CardSkeleton() {
  return (
    <div className="rounded-[18px] border border-sand bg-white p-6">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-4 h-6 w-3/5" />
      <Skeleton className="mt-3 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-4/5" />
      <div className="mt-6 flex gap-3">
        <Skeleton className="h-9 w-28 rounded-full" />
        <Skeleton className="h-9 w-24 rounded-full" />
      </div>
    </div>
  )
}

export function EmptyState({
  icon: Icon,
  title,
  body,
  actionLabel,
  onAction,
  actionTo,
}: {
  icon: LucideIcon
  title: string
  body: string
  actionLabel?: string
  onAction?: () => void
  actionTo?: string
}) {
  return (
    <div className="flex flex-col items-center rounded-[18px] border border-dashed border-sand bg-white/60 px-6 py-14 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-teal-50 text-teal-500">
        <Icon size={28} />
      </span>
      <h3 className="mt-5 text-xl">{title}</h3>
      <p className="mt-2 max-w-md text-[.95rem] leading-relaxed text-ink-soft">
        {body}
      </p>
      {actionLabel && actionTo && (
        <Button to={actionTo} size="sm" className="mt-6">
          {actionLabel}
        </Button>
      )}
      {actionLabel && onAction && !actionTo && (
        <Button onClick={onAction} size="sm" className="mt-6">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

export function ErrorNote({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-red-200 bg-rose-tint px-4 py-3 text-sm font-medium text-rose-alert">
      {children}
    </div>
  )
}
