import type { LucideIcon } from 'lucide-react'
import { cn } from '../../lib/cn'

/* Stat tiles carry no chart, so identity comes from the label and icon;
   the accent tint is decoration, never the sole carrier of meaning. */
const tones = {
  teal: 'bg-teal-50 text-teal-600',
  marigold: 'bg-marigold-50 text-marigold-500',
  violet: 'bg-violet-50 text-violet-600',
  success: 'bg-emerald-50 text-emerald-600',
  neutral: 'bg-cream-deep text-ink-soft',
}

export default function StatTile({
  label,
  value,
  icon: Icon,
  tone = 'neutral',
  note,
}: {
  label: string
  value: string | number
  icon: LucideIcon
  tone?: keyof typeof tones
  note?: string
}) {
  return (
    <div className="rounded-[18px] border border-sand bg-white p-5 shadow-[0_1px_2px_rgba(14,27,26,.04)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[.78rem] font-bold uppercase tracking-[.1em] text-ink-muted">
          {label}
        </p>
        <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-xl', tones[tone])}>
          <Icon size={17} />
        </span>
      </div>
      <p className="mt-3 font-display text-[2rem] font-600 leading-none text-ink">
        {value}
      </p>
      {note && <p className="mt-2 text-[.8rem] text-ink-muted">{note}</p>}
    </div>
  )
}
