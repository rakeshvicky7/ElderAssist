import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BadgeCheck,
  CalendarClock,
  Camera,
  MapPin,
  Printer,
  Star,
  Zap,
} from 'lucide-react'

import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge, { StatusBadge } from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import { Textarea } from '../../components/ui/Field'
import { CardSkeleton, ErrorNote } from '../../components/ui/States'
import { useAuth } from '../../context/useAuth'
import { useToast } from '../../components/ui/toast-context'
import { supabase } from '../../lib/supabase'
import { fetchTask, notify, updateTask } from '../../lib/api'
import { inr, longDate, parseBudget, timeAgo } from '../../lib/format'
import type { TaskRecord, UserProfile } from '../../types/app'

const lifecycle: Array<[string, string]> = [
  ['open', 'Posted'],
  ['accepted', 'Helper assigned'],
  ['en-route', 'On the way'],
  ['in-progress', 'In progress'],
  ['completed', 'Completed'],
]

export default function RequestDetailPage() {
  const { id } = useParams()
  const { profile, role } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const [task, setTask] = useState<TaskRecord | null>(null)
  const [helper, setHelper] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [rateOpen, setRateOpen] = useState(false)
  const [stars, setStars] = useState(5)
  const [review, setReview] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    if (!id) return
    const { data, error: readError } = await fetchTask(Number(id))
    if (readError) setError(readError)
    setTask(data)
    setLoading(false)

    if (data?.accepted_by) {
      const { data: row } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.accepted_by)
        .maybeSingle()
      setHelper(row as UserProfile | null)
    }
  }, [id])

  useEffect(() => {
    void load()
    const channel = supabase
      .channel(`task-${id}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'tasks',
          filter: `id=eq.${id}`,
        },
        () => void load()
      )
      .subscribe()
    return () => {
      supabase.removeChannel(channel)
    }
  }, [id, load])

  async function submitRating() {
    if (!task) return
    setBusy(true)
    const { error: writeError } = await updateTask(task.id, {
      rating: stars,
      review: review.trim() || null,
    })
    setBusy(false)
    if (writeError) {
      toast.error(writeError)
      return
    }
    if (task.accepted_by) {
      await notify(
        task.accepted_by,
        `You received a ${stars}-star rating for "${task.title}".`,
        task.id
      )
    }
    setRateOpen(false)
    toast.success('Thank you — your rating helps other families.')
    void load()
  }

  if (loading) return <CardSkeleton />

  if (!task) {
    return (
      <>
        <ErrorNote>{error ?? 'This request could not be found.'}</ErrorNote>
        <Button variant="outline" className="mt-5" onClick={() => navigate(-1)}>
          <ArrowLeft size={17} /> Go back
        </Button>
      </>
    )
  }

  const stageIndex = lifecycle.findIndex(([key]) => key === task.status)
  const isOwner = task.user_id === profile?.id
  const amount = parseBudget(task.final_amount ?? task.budget)

  return (
    <>
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to={role === 'helper' ? '/app/assigned' : '/app/requests'}
          className="inline-flex items-center gap-2 text-[.9rem] font-semibold text-ink-soft hover:text-teal-700"
        >
          <ArrowLeft size={17} /> Back to list
        </Link>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Printer size={15} /> Print / save as PDF
        </Button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-5">
          <Card className="overflow-hidden">
            {task.image_url && (
              <img
                src={task.image_url}
                alt=""
                className="h-56 w-full object-cover"
              />
            )}
            <div className="p-7">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={task.status} />
                <Badge tone="neutral">{task.category}</Badge>
                {task.priority === 'urgent' && (
                  <Badge tone="danger">
                    <Zap size={12} /> Urgent
                  </Badge>
                )}
                {task.recurrence && task.recurrence !== 'none' && (
                  <Badge tone="info">Repeats {task.recurrence}</Badge>
                )}
              </div>

              <h1 className="mt-4 text-[1.9rem] leading-tight">{task.title}</h1>

              {task.description && (
                <p className="mt-4 whitespace-pre-line text-[1rem] leading-relaxed text-ink-soft">
                  {task.description}
                </p>
              )}

              <dl className="mt-6 grid gap-4 border-t border-sand pt-5 sm:grid-cols-2">
                {[
                  ['Location', task.location, MapPin],
                  ['Posted', longDate(task.created_at), CalendarClock],
                  [
                    'Scheduled for',
                    task.scheduled_for ? longDate(task.scheduled_for) : 'As soon as possible',
                    CalendarClock,
                  ],
                  ['Budget', inr(amount), undefined],
                ].map(([label, value, Icon]) => {
                  const Component = Icon as typeof MapPin | undefined
                  return (
                    <div key={label as string}>
                      <dt className="text-[.72rem] font-bold uppercase tracking-[.12em] text-ink-muted">
                        {label as string}
                      </dt>
                      <dd className="mt-1 flex items-center gap-1.5 font-semibold text-ink">
                        {Component && (
                          <Component size={15} className="text-teal-600" />
                        )}
                        {value as string}
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          </Card>

          <Card className="p-7">
            <h2 className="text-[1.25rem]">Visit timeline</h2>
            <ol className="mt-5 space-y-4">
              {lifecycle.map(([key, label], index) => {
                const reached =
                  task.status === 'cancelled'
                    ? index === 0
                    : index <= (stageIndex === -1 ? 0 : stageIndex)
                const stamp =
                  key === 'open'
                    ? task.created_at
                    : key === 'accepted'
                      ? task.accepted_at
                      : key === 'completed'
                        ? task.completed_at
                        : null

                return (
                  <li key={key} className="flex items-start gap-4">
                    <span className="flex flex-col items-center">
                      <span
                        className={
                          reached
                            ? 'h-3.5 w-3.5 rounded-full bg-teal-600 ring-4 ring-teal-100'
                            : 'h-3.5 w-3.5 rounded-full border-2 border-sand bg-white'
                        }
                      />
                      {index < lifecycle.length - 1 && (
                        <span
                          className={`mt-1 h-9 w-px ${reached ? 'bg-teal-200' : 'bg-sand'}`}
                        />
                      )}
                    </span>
                    <span className="flex-1 pb-1">
                      <span
                        className={`block font-semibold ${reached ? 'text-ink' : 'text-ink-muted'}`}
                      >
                        {label}
                      </span>
                      {stamp && (
                        <span className="block text-[.82rem] text-ink-muted">
                          {longDate(stamp)} · {timeAgo(stamp)}
                        </span>
                      )}
                    </span>
                  </li>
                )
              })}
            </ol>

            {task.status === 'cancelled' && (
              <p className="mt-4 rounded-xl border border-red-200 bg-rose-tint p-4 text-[.9rem] font-medium text-rose-alert">
                This request was cancelled{' '}
                {task.cancelled_at ? timeAgo(task.cancelled_at) : ''}.
              </p>
            )}
          </Card>

          {task.status === 'completed' && (
            <Card className="p-7">
              <h2 className="flex items-center gap-2 text-[1.25rem]">
                <Camera size={19} className="text-teal-600" /> Evidence
              </h2>
              {task.completion_note ? (
                <p className="mt-3 whitespace-pre-line text-[.97rem] leading-relaxed text-ink-soft">
                  {task.completion_note}
                </p>
              ) : (
                <p className="mt-3 text-[.95rem] text-ink-muted">
                  No closing note was recorded for this visit.
                </p>
              )}
              {task.completion_photo_url && (
                <img
                  src={task.completion_photo_url}
                  alt="Completion evidence"
                  className="mt-4 w-full rounded-xl border border-sand"
                />
              )}
            </Card>
          )}
        </div>

        <div className="space-y-5">
          {helper ? (
            <Card className="p-7">
              <p className="text-[.72rem] font-bold uppercase tracking-[.12em] text-ink-muted">
                helper
              </p>
              <div className="mt-4 flex items-start gap-3.5">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-teal-700 font-display text-lg font-600 text-cream">
                  {(helper.full_name ?? 'CP').slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[1.2rem] font-600 text-ink">
                    {helper.full_name ?? 'helper'}
                  </p>
                  <p className="text-[.85rem] text-ink-muted">
                    {helper.city ?? '—'}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[.8rem] font-semibold">
                    {helper.rating != null && (
                      <span className="inline-flex items-center gap-1 text-marigold-500">
                        <Star size={12} fill="currentColor" />{' '}
                        {Number(helper.rating).toFixed(1)}
                      </span>
                    )}
                    <span className="text-ink-muted">
                      {helper.completed_count ?? 0} visits
                    </span>
                    <span className="inline-flex items-center gap-1 text-teal-600">
                      <BadgeCheck size={12} /> Verified
                    </span>
                  </div>
                </div>
              </div>
              {helper.phone && isOwner && (
                <Button
                  href={`tel:${helper.phone}`}
                  variant="outline"
                  size="sm"
                  full
                  className="mt-5"
                >
                  Call {helper.phone}
                </Button>
              )}
            </Card>
          ) : (
            <Card className="p-7">
              <p className="text-[.72rem] font-bold uppercase tracking-[.12em] text-ink-muted">
                helper
              </p>
              <p className="mt-3 text-[.95rem] leading-relaxed text-ink-soft">
                Not yet assigned. Verified helpers near this pin code can see
                the request now — most are picked up within a few hours.
              </p>
            </Card>
          )}

          <Card className="p-7">
            <p className="text-[.72rem] font-bold uppercase tracking-[.12em] text-ink-muted">
              Billing
            </p>
            <div className="mt-4 space-y-2 text-[.9rem]">
              <div className="flex justify-between text-ink-soft">
                <span>Budget posted</span>
                <span className="font-semibold text-ink">{inr(amount)}</span>
              </div>
              <div className="flex justify-between text-ink-soft">
                <span>Helper receives</span>
                <span>{inr(amount)}</span>
              </div>
              <div className="flex justify-between text-ink-soft">
                <span>ElderAssist fee</span>
                <span>{inr(0)}</span>
              </div>
              <div className="flex justify-between border-t border-sand pt-2 text-ink-soft">
                <span>Status</span>
                <span className="font-semibold text-ink">
                  {task.status === 'completed' ? 'Settled' : 'Not yet due'}
                </span>
              </div>
            </div>
          </Card>

          {isOwner && task.status === 'completed' && (
            <Card className="p-7">
              <h2 className="text-[1.2rem]">Rate this visit</h2>
              {task.rating ? (
                <>
                  <div className="mt-3 flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={20}
                        className={
                          star <= (task.rating ?? 0)
                            ? 'fill-marigold-400 text-marigold-400'
                            : 'text-sand'
                        }
                      />
                    ))}
                  </div>
                  {task.review && (
                    <p className="mt-3 text-[.92rem] leading-relaxed text-ink-soft">
                      “{task.review}”
                    </p>
                  )}
                </>
              ) : (
                <>
                  <p className="mt-2 text-[.92rem] leading-relaxed text-ink-soft">
                    Ratings decide who keeps working on this platform. Please be
                    honest.
                  </p>
                  <Button
                    size="sm"
                    full
                    className="mt-4"
                    onClick={() => setRateOpen(true)}
                  >
                    Leave a rating
                  </Button>
                </>
              )}
            </Card>
          )}
        </div>
      </div>

      <Modal
        open={rateOpen}
        onClose={() => setRateOpen(false)}
        title="Rate this visit"
        description="Your rating is visible to our operations team and shapes the helper's standing."
      >
        <div className="flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setStars(star)}
              aria-label={`${star} star${star > 1 ? 's' : ''}`}
              className="p-1"
            >
              <Star
                size={34}
                className={
                  star <= stars
                    ? 'fill-marigold-400 text-marigold-400'
                    : 'text-sand'
                }
              />
            </button>
          ))}
        </div>
        <div className="mt-6">
          <Textarea
            label="Anything you want to add?"
            value={review}
            onChange={(event) => setReview(event.target.value)}
            placeholder="Was on time, explained what the doctor said clearly, sent the prescription photograph before leaving."
          />
        </div>
        <Button
          full
          className="mt-6"
          onClick={() => void submitRating()}
          disabled={busy}
        >
          {busy ? 'Submitting…' : 'Submit rating'}
        </Button>
      </Modal>
    </>
  )
}
