import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  CalendarPlus,
  CheckCircle2,
  ClipboardList,
  Compass,
  Filter,
} from 'lucide-react'

import { PageTitle, SearchInput } from '../../components/app/AppShell'
import RequestCard from '../../components/app/RequestCard'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { CardSkeleton, EmptyState, ErrorNote } from '../../components/ui/States'
import { useAuth } from '../../context/useAuth'
import { useToast } from '../../components/ui/toast-context'
import { supabase } from '../../lib/supabase'
import {
  acceptTask,
  fetchOpenTasks,
  fetchTasksForFamily,
  fetchTasksForHelper,
  notify,
  updateTask,
} from '../../lib/api'
import { parseBudget } from '../../lib/format'
import { SERVICES } from '../../data/content'
import type { TaskRecord } from '../../types/app'
import { cn } from '../../lib/cn'

type Mode = 'family' | 'available' | 'assigned' | 'completed'

const config: Record<
  Mode,
  { title: string; subtitle: string; empty: [string, string] }
> = {
  family: {
    title: 'My requests',
    subtitle:
      'Everything you have asked for, and where each one has got to.',
    empty: [
      'No requests yet',
      'Post your first one — it takes under two minutes and you are not charged until a visit closes.',
    ],
  },
  available: {
    title: 'Find work',
    subtitle:
      'Open requests from families near you. Accepting one assigns it to you immediately.',
    empty: [
      'Nothing open right now',
      'New requests appear here the moment a family posts one — this page updates live, so you can leave it open.',
    ],
  },
  assigned: {
    title: 'My visits',
    subtitle: 'Requests assigned to you. Update the status as you go.',
    empty: [
      'No visits assigned',
      'Accept an open request and it will appear here.',
    ],
  },
  completed: {
    title: 'Completed',
    subtitle: 'Closed visits, with their evidence and rating.',
    empty: ['Nothing completed yet', 'Completed visits are archived here.'],
  },
}

export default function RequestListPage({ mode }: { mode: Mode }) {
  const { profile, role } = useAuth()
  const toast = useToast()
  const userId = profile?.id

  const [tasks, setTasks] = useState<TaskRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('newest')
  const [working, setWorking] = useState<number | null>(null)

  const load = useCallback(async () => {
    if (!userId) return
    let result

    if (mode === 'available') result = await fetchOpenTasks(userId)
    else if (mode === 'family') result = await fetchTasksForFamily(userId)
    else result = await fetchTasksForHelper(userId)

    if (result.error) setError(result.error)
    else setError(null)

    let rows = result.data ?? []
    if (mode === 'assigned') {
      rows = rows.filter((task) => task.status !== 'completed')
    }
    if (mode === 'completed') {
      rows =
        role === 'helper'
          ? rows.filter((task) => task.status === 'completed')
          : rows
    }
    setTasks(rows)
    setLoading(false)
  }, [mode, role, userId])

  useEffect(() => {
    void load()
    const channel = supabase
      .channel(`list-${mode}-${userId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks' },
        () => void load()
      )
      .subscribe()
    return () => {
      supabase.removeChannel(channel)
    }
  }, [load, mode, userId])

  const shown = useMemo(() => {
    const term = query.trim().toLowerCase()
    let rows = tasks.filter((task) => {
      const matchesTerm =
        !term ||
        task.title.toLowerCase().includes(term) ||
        (task.description ?? '').toLowerCase().includes(term) ||
        task.location.toLowerCase().includes(term)
      const matchesCategory =
        category === 'all' || task.category === category
      return matchesTerm && matchesCategory
    })

    rows = [...rows].sort((a, b) => {
      if (sort === 'budget-high')
        return parseBudget(b.budget) - parseBudget(a.budget)
      if (sort === 'budget-low')
        return parseBudget(a.budget) - parseBudget(b.budget)
      if (sort === 'oldest')
        return (
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        )
      return (
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      )
    })

    return rows
  }, [tasks, query, category, sort])

  async function handleAccept(task: TaskRecord) {
    if (!userId) return
    setWorking(task.id)
    const { error: acceptError } = await acceptTask(task.id, userId)
    setWorking(null)

    if (acceptError) {
      toast.error(acceptError)
      void load()
      return
    }

    await notify(
      task.user_id,
      `${profile?.full_name ?? 'A Care Partner'} accepted your request "${task.title}".`,
      task.id
    )
    toast.success('Accepted. The family has been notified.')
    void load()
  }

  async function handleStatus(task: TaskRecord, status: string) {
    setWorking(task.id)
    const patch: Partial<TaskRecord> = { status }
    if (status === 'completed') {
      patch.completed_at = new Date().toISOString()
      patch.final_amount = parseBudget(task.budget)
    }
    const { error: writeError } = await updateTask(task.id, patch)
    setWorking(null)

    if (writeError) {
      toast.error(writeError)
      return
    }

    const message =
      status === 'completed'
        ? `Your request "${task.title}" has been completed.`
        : status === 'en-route'
          ? `Your Care Partner is on the way for "${task.title}".`
          : `Work has started on "${task.title}".`

    await notify(task.user_id, message, task.id)
    toast.success('Updated. The family has been notified.')
    void load()
  }

  async function handleCancel(task: TaskRecord) {
    setWorking(task.id)
    const { error: writeError } = await updateTask(task.id, {
      status: 'cancelled',
      cancelled_at: new Date().toISOString(),
    })
    setWorking(null)
    if (writeError) {
      toast.error(writeError)
      return
    }
    toast.success('Request cancelled.')
    void load()
  }

  const settings = config[mode]

  return (
    <>
      <PageTitle
        title={settings.title}
        subtitle={settings.subtitle}
        action={
          role === 'family_member' ? (
            <Button to="/app/requests/new">
              <CalendarPlus size={17} /> New request
            </Button>
          ) : undefined
        }
      />

      {error && (
        <div className="mb-5">
          <ErrorNote>{error}</ErrorNote>
        </div>
      )}

      <Card className="mb-6 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search by title, description or area…"
          />
          <div className="flex gap-3">
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Filter by category"
              className="rounded-xl border border-sand bg-white px-4 py-3 text-[.9rem] font-medium focus:border-teal-400 focus:outline-none focus:ring-4 focus:ring-teal-100"
            >
              <option value="all">All categories</option>
              {SERVICES.map((service) => (
                <option key={service.slug} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort"
              className="rounded-xl border border-sand bg-white px-4 py-3 text-[.9rem] font-medium focus:border-teal-400 focus:outline-none focus:ring-4 focus:ring-teal-100"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="budget-high">Budget: high to low</option>
              <option value="budget-low">Budget: low to high</option>
            </select>
          </div>
        </div>
        {(query || category !== 'all') && (
          <p className="mt-3 flex items-center gap-2 text-[.84rem] text-ink-muted">
            <Filter size={13} />
            {shown.length} of {tasks.length} shown
            <button
              onClick={() => {
                setQuery('')
                setCategory('all')
              }}
              className="font-semibold text-teal-700 hover:underline"
            >
              Clear
            </button>
          </p>
        )}
      </Card>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      ) : shown.length === 0 ? (
        <EmptyState
          icon={
            mode === 'available'
              ? Compass
              : mode === 'completed'
                ? CheckCircle2
                : ClipboardList
          }
          title={settings.empty[0]}
          body={settings.empty[1]}
          actionLabel={role === 'family_member' ? 'Create a request' : undefined}
          actionTo={role === 'family_member' ? '/app/requests/new' : undefined}
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((task) => (
            <RequestCard key={task.id} task={task}>
              {mode === 'available' && (
                <Button
                  size="sm"
                  onClick={() => void handleAccept(task)}
                  disabled={working === task.id}
                >
                  {working === task.id ? 'Accepting…' : 'Accept'}
                </Button>
              )}

              {mode === 'assigned' && (
                <>
                  {task.status === 'accepted' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => void handleStatus(task, 'en-route')}
                      disabled={working === task.id}
                    >
                      On the way
                    </Button>
                  )}
                  {(task.status === 'en-route' ||
                    task.status === 'accepted') && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => void handleStatus(task, 'in-progress')}
                      disabled={working === task.id}
                    >
                      Start
                    </Button>
                  )}
                  {task.status === 'in-progress' && (
                    <Button
                      size="sm"
                      onClick={() => void handleStatus(task, 'completed')}
                      disabled={working === task.id}
                    >
                      Complete
                    </Button>
                  )}
                </>
              )}

              {mode === 'family' && task.status === 'open' && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => void handleCancel(task)}
                  disabled={working === task.id}
                  className={cn('text-rose-alert hover:bg-rose-tint')}
                >
                  Cancel
                </Button>
              )}

              <Button size="sm" variant="outline" to={`/app/requests/${task.id}`}>
                Details
              </Button>
            </RequestCard>
          ))}
        </div>
      )}
    </>
  )
}
