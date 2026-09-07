import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Tone =
  | 'teal' | 'marigold' | 'neutral' | 'success'
  | 'danger' | 'info' | 'violet'

const tones: Record<Tone, string> = {
  teal: 'bg-teal-50 text-teal-700 border-teal-200',
  marigold: 'bg-marigold-50 text-marigold-600 border-marigold-200',
  neutral: 'bg-cream-deep text-ink-soft border-sand',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  danger: 'bg-rose-tint text-rose-alert border-red-200',
  info: 'bg-sky-50 text-sky-700 border-sky-200',
  violet: 'bg-violet-50 text-violet-700 border-violet-200',
}

export default function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1',
        'text-xs font-semibold tracking-wide',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  )
}

const statusTone: Record<string, Tone> = {
  open: 'marigold',
  accepted: 'info',
  'in-progress': 'info',
  'en-route': 'info',
  completed: 'success',
  cancelled: 'neutral',
  active: 'danger',
  resolved: 'success',
  verified: 'success',
  pending: 'marigold',
}

const statusLabel: Record<string, string> = {
  open: 'Awaiting partner',
  accepted: 'Partner assigned',
  'in-progress': 'In progress',
  'en-route': 'On the way',
  completed: 'Completed',
  cancelled: 'Cancelled',
  active: 'Active',
  resolved: 'Resolved',
}

export function StatusBadge({ status }: { status: string }) {
  const key = (status || '').toLowerCase()
  return (
    <Badge tone={statusTone[key] ?? 'neutral'}>
      <span
        className="h-1.5 w-1.5 rounded-full bg-current"
        aria-hidden
      />
      {statusLabel[key] ?? status}
    </Badge>
  )
}
