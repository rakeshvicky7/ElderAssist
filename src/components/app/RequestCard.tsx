import { Link } from 'react-router-dom'
import { CalendarClock, MapPin, Zap } from 'lucide-react'
import Card from '../ui/Card'
import Badge, { StatusBadge } from '../ui/Badge'
import { inr, parseBudget, timeAgo } from '../../lib/format'
import type { TaskRecord } from '../../types/app'

export default function RequestCard({
  task,
  children,
}: {
  task: TaskRecord
  children?: React.ReactNode
}) {
  return (
    <Card hover className="flex flex-col overflow-hidden">
      {task.image_url && (
        <img
          src={task.image_url}
          alt=""
          loading="lazy"
          className="h-40 w-full object-cover"
        />
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={task.status} />
          <Badge tone="neutral">{task.category}</Badge>
          {task.priority === 'urgent' && (
            <Badge tone="danger">
              <Zap size={12} /> Urgent
            </Badge>
          )}
        </div>

        <h3 className="mt-3.5 text-[1.2rem] leading-snug">
          <Link
            to={`/app/requests/${task.id}`}
            className="hover:text-teal-700 hover:underline underline-offset-4"
          >
            {task.title}
          </Link>
        </h3>

        {task.description && (
          <p className="mt-2 line-clamp-2 text-[.92rem] leading-relaxed text-ink-soft">
            {task.description}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[.84rem] text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} /> {task.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock size={14} /> {timeAgo(task.created_at)}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-sand pt-4">
          <span className="font-display text-[1.35rem] font-600 text-teal-700">
            {inr(parseBudget(task.budget))}
          </span>
          <div className="flex gap-2">{children}</div>
        </div>
      </div>
    </Card>
  )
}
