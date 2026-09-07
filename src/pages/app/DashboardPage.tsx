import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ArrowRight,
  CalendarPlus,
  CheckCircle2,
  ClipboardList,
  Clock,
  Compass,
  IndianRupee,
  Siren,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react'

import { PageTitle } from '../../components/app/AppShell'
import StatTile from '../../components/app/StatTile'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { StatusBadge } from '../../components/ui/Badge'
import { CardSkeleton, EmptyState } from '../../components/ui/States'
import { useAuth } from '../../context/useAuth'
import { supabase } from '../../lib/supabase'
import {
  fetchElders,
  fetchOpenTasks,
  fetchTasksForFamily,
  fetchTasksForHelper,
} from '../../lib/api'
import { inr, parseBudget, timeAgo } from '../../lib/format'
import { AXIS, SEQUENTIAL, TOOLTIP_STYLE } from '../../lib/chartTheme'
import type { TaskRecord } from '../../types/app'

/** Visits per month, derived from the family's own request history. */
function monthlySeries(tasks: TaskRecord[]) {
  const buckets = new Map<string, { label: string; spend: number; visits: number }>()
  const now = new Date()

  for (let offset = 5; offset >= 0; offset -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1)
    const key = `${date.getFullYear()}-${date.getMonth()}`
    buckets.set(key, {
      label: date.toLocaleDateString('en-IN', { month: 'short' }),
      spend: 0,
      visits: 0,
    })
  }

  tasks.forEach((task) => {
    const date = new Date(task.created_at)
    const key = `${date.getFullYear()}-${date.getMonth()}`
    const bucket = buckets.get(key)
    if (!bucket) return
    bucket.visits += 1
    bucket.spend += parseBudget(task.final_amount ?? task.budget)
  })

  return Array.from(buckets.values())
}

function CategoryChart({ tasks }: { tasks: TaskRecord[] }) {
  const rows = useMemo(() => {
    const counts = new Map<string, number>()
    tasks.forEach((task) => {
      counts.set(task.category, (counts.get(task.category) ?? 0) + 1)
    })
    return Array.from(counts.entries())
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6)
  }, [tasks])

  if (!rows.length) return null

  const max = rows[0].count

  return (
    <figure>
      <figcaption className="font-display text-[1.15rem] font-600 text-ink">
        Requests by category
      </figcaption>
      <p className="mb-4 text-[.82rem] text-ink-muted">
        All time · count of requests
      </p>
      <div style={{ height: rows.length * 44 + 24 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={rows}
            layout="vertical"
            margin={{ top: 0, right: 34, left: 0, bottom: 0 }}
            barCategoryGap={10}
          >
            <CartesianGrid stroke={AXIS.grid} horizontal={false} />
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="category"
              tick={AXIS.tick}
              tickLine={false}
              axisLine={false}
              width={128}
            />
            <Tooltip
              cursor={{ fill: 'rgba(30,128,121,.06)' }}
              contentStyle={TOOLTIP_STYLE}
              formatter={(value) => [`${Number(value)} requests`, '']}
            />
            <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={18}>
              {rows.map((row) => (
                <Cell
                  key={row.category}
                  /* Sequential single hue: darker = more. Magnitude, not identity. */
                  fill={
                    SEQUENTIAL[
                      Math.min(
                        SEQUENTIAL.length - 1,
                        2 + Math.round((row.count / max) * 4)
                      )
                    ]
                  }
                />
              ))}
              <LabelList
                dataKey="count"
                position="right"
                style={{
                  fill: '#3D5250',
                  fontSize: 12,
                  fontWeight: 700,
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  )
}

function SpendChart({
  data,
  title,
  share = 1,
}: {
  data: ReturnType<typeof monthlySeries>
  title: string
  share?: number
}) {
  const rows = data.map((row) => ({ ...row, spend: row.spend * share }))
  return (
    <figure>
      <figcaption className="font-display text-[1.15rem] font-600 text-ink">
        {title}
      </figcaption>
      <p className="mb-4 text-[.82rem] text-ink-muted">Last six months</p>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={rows} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid stroke={AXIS.grid} vertical={false} />
            <XAxis
              dataKey="label"
              tick={AXIS.tick}
              tickLine={false}
              axisLine={{ stroke: AXIS.line }}
              dy={6}
            />
            <YAxis
              tick={AXIS.tick}
              tickLine={false}
              axisLine={false}
              width={62}
              tickFormatter={(value: number) => inr(value, true)}
            />
            <Tooltip
              cursor={{ fill: 'rgba(30,128,121,.06)' }}
              contentStyle={TOOLTIP_STYLE}
              labelStyle={{ fontWeight: 700, color: '#0E1B1A' }}
              formatter={(value) => [inr(Number(value)), title]}
            />
            <Bar
              dataKey="spend"
              fill="#1E8079"
              radius={[4, 4, 0, 0]}
              maxBarSize={38}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  )
}

export default function DashboardPage() {
  const { profile, role } = useAuth()
  const userId = profile?.id

  const [tasks, setTasks] = useState<TaskRecord[]>([])
  const [openPool, setOpenPool] = useState<TaskRecord[]>([])
  const [elderCount, setElderCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!userId || !role) return
    let active = true

    const load = async () => {
      if (role === 'family_member') {
        const [taskResult, elderResult] = await Promise.all([
          fetchTasksForFamily(userId),
          fetchElders(userId),
        ])
        if (!active) return
        setTasks(taskResult.data ?? [])
        setElderCount(elderResult.data?.length ?? 0)
      } else {
        const [mine, pool] = await Promise.all([
          fetchTasksForHelper(userId),
          fetchOpenTasks(userId),
        ])
        if (!active) return
        setTasks(mine.data ?? [])
        setOpenPool(pool.data ?? [])
      }
      setLoading(false)
    }

    void load()

    const channel = supabase
      .channel(`dashboard-${userId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks' },
        () => void load()
      )
      .subscribe()

    return () => {
      active = false
      supabase.removeChannel(channel)
    }
  }, [userId, role])

  const counts = useMemo(() => {
    const by = (status: string) =>
      tasks.filter((task) => task.status === status).length
    return {
      total: tasks.length,
      open: by('open'),
      active:
        by('accepted') + by('in-progress') + by('en-route'),
      completed: by('completed'),
      spend: tasks
        .filter((task) => task.status === 'completed')
        .reduce(
          (sum, task) => sum + parseBudget(task.final_amount ?? task.budget),
          0
        ),
    }
  }, [tasks])

  const series = useMemo(() => monthlySeries(tasks), [tasks])
  const recent = tasks.slice(0, 5)
  const firstName = (profile?.full_name ?? '').split(' ')[0] || 'there'

  if (loading) {
    return (
      <>
        <PageTitle title="Loading your dashboard…" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      </>
    )
  }

  /* ------------------------------- helper ------------------------------- */
  if (role === 'helper') {
    const rating = profile?.rating
    return (
      <>
        <PageTitle
          title={`Good to see you, ${firstName}`}
          subtitle="Here is your work at a glance. New requests near you appear the moment a family posts them."
          action={
            <Button to="/app/available">
              <Compass size={17} /> Find work
            </Button>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile
            label="Open near you"
            value={openPool.length}
            icon={Compass}
            tone="marigold"
            note="Unclaimed requests in the pool"
          />
          <StatTile
            label="Active visits"
            value={counts.active}
            icon={Clock}
            tone="teal"
            note="Accepted or in progress"
          />
          <StatTile
            label="Completed"
            value={counts.completed}
            icon={CheckCircle2}
            tone="success"
            note="All time"
          />
          <StatTile
            label="Earnings"
            value={inr(counts.spend * 0.68)}
            icon={IndianRupee}
            tone="violet"
            note="68% partner share, completed visits"
          />
        </div>

        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Card className="p-7">
            <SpendChart data={series} title="Earnings" share={0.68} />
          </Card>

          <div className="space-y-5">
            <Card className="p-7">
              <p className="text-[.78rem] font-bold uppercase tracking-[.1em] text-ink-muted">
                Your rating
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-[2.6rem] font-600 leading-none text-teal-700">
                  {rating ? rating.toFixed(1) : '—'}
                </span>
                <span className="text-[.9rem] text-ink-muted">out of 5</span>
              </div>
              <div className="mt-3 flex gap-1" aria-hidden>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className={
                      rating && star <= Math.round(rating)
                        ? 'fill-marigold-400 text-marigold-400'
                        : 'text-sand'
                    }
                  />
                ))}
              </div>
              <p className="mt-4 text-[.86rem] leading-relaxed text-ink-soft">
                {rating
                  ? 'Partners are reviewed monthly. Below 4.3 triggers retraining.'
                  : 'Complete your first visits to build a rating. Families see it before they confirm you.'}
              </p>
            </Card>

            <Card className="border-marigold-200 bg-marigold-50 p-7">
              <TrendingUp size={22} className="text-marigold-500" />
              <h3 className="mt-3 text-[1.2rem]">Raise your earnings</h3>
              <p className="mt-2 text-[.9rem] leading-relaxed text-ink-soft">
                Partners who complete the advanced medical-escort module take
                hospital visits, which pay roughly 2.4× a standard errand.
              </p>
              <Button to="/app/profile" variant="outline" size="sm" className="mt-4">
                See training <ArrowRight size={15} />
              </Button>
            </Card>
          </div>
        </div>

        <Card className="mt-5 p-7">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-[1.3rem]">Your recent visits</h2>
            <Link
              to="/app/assigned"
              className="text-[.88rem] font-semibold text-teal-700 hover:underline"
            >
              View all
            </Link>
          </div>
          {recent.length === 0 ? (
            <EmptyState
              icon={Compass}
              title="No visits yet"
              body="Browse open requests near you and accept your first one. Most partners get their first booking within 48 hours of verification."
              actionLabel="Find work"
              actionTo="/app/available"
            />
          ) : (
            <ul className="divide-y divide-sand">
              {recent.map((task) => (
                <li key={task.id}>
                  <Link
                    to={`/app/requests/${task.id}`}
                    className="flex items-center justify-between gap-4 py-3.5 hover:bg-cream/60"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-ink">
                        {task.title}
                      </span>
                      <span className="block truncate text-[.82rem] text-ink-muted">
                        {task.category} · {task.location} ·{' '}
                        {timeAgo(task.created_at)}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="font-semibold text-teal-700">
                        {inr(parseBudget(task.budget) * 0.68)}
                      </span>
                      <StatusBadge status={task.status} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </>
    )
  }

  /* ------------------------------- family -------------------------------- */
  return (
    <>
      <PageTitle
        title={`Hello, ${firstName}`}
        subtitle="Everything happening around your parents, in one place."
        action={
          <Button to="/app/requests/new">
            <CalendarPlus size={17} /> New request
          </Button>
        }
      />

      {elderCount === 0 && (
        <Card className="mb-5 border-marigold-200 bg-marigold-50 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <Users size={22} className="mt-1 shrink-0 text-marigold-500" />
              <div>
                <h3 className="text-[1.15rem]">
                  Start by adding your parent's profile
                </h3>
                <p className="mt-1 text-[.92rem] leading-relaxed text-ink-soft">
                  Blood group, conditions, medication and emergency contacts.
                  It takes five minutes and it is the file a paramedic sees.
                </p>
              </div>
            </div>
            <Button to="/app/elders" size="sm">
              Add a parent <ArrowRight size={15} />
            </Button>
          </div>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="Total requests"
          value={counts.total}
          icon={ClipboardList}
          note="Since you joined"
        />
        <StatTile
          label="Awaiting a partner"
          value={counts.open}
          icon={Clock}
          tone="marigold"
          note="Not yet accepted"
        />
        <StatTile
          label="In progress"
          value={counts.active}
          icon={TrendingUp}
          tone="teal"
          note="Assigned or under way"
        />
        <StatTile
          label="Completed"
          value={counts.completed}
          icon={CheckCircle2}
          tone="success"
          note={`${inr(counts.spend)} spent`}
        />
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
        <Card className="p-7">
          <SpendChart data={series} title="Care spend" />
        </Card>
        <Card className="p-7">
          {tasks.length ? (
            <CategoryChart tasks={tasks} />
          ) : (
            <EmptyState
              icon={ClipboardList}
              title="No data yet"
              body="Once you have posted a few requests, this is where the pattern of your parents' needs becomes visible."
            />
          )}
        </Card>
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Card className="p-7">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-[1.3rem]">Recent requests</h2>
            <Link
              to="/app/requests"
              className="text-[.88rem] font-semibold text-teal-700 hover:underline"
            >
              View all
            </Link>
          </div>
          {recent.length === 0 ? (
            <EmptyState
              icon={CalendarPlus}
              title="Nothing requested yet"
              body="Post your first request — a companionship visit is the one families are most glad they tried."
              actionLabel="Create a request"
              actionTo="/app/requests/new"
            />
          ) : (
            <ul className="divide-y divide-sand">
              {recent.map((task) => (
                <li key={task.id}>
                  <Link
                    to={`/app/requests/${task.id}`}
                    className="flex items-center justify-between gap-4 py-3.5 hover:bg-cream/60"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-ink">
                        {task.title}
                      </span>
                      <span className="block truncate text-[.82rem] text-ink-muted">
                        {task.category} · {task.location} ·{' '}
                        {timeAgo(task.created_at)}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="font-semibold text-teal-700">
                        {inr(parseBudget(task.budget))}
                      </span>
                      <StatusBadge status={task.status} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div className="space-y-5">
          <Card className="border-red-200 bg-rose-tint p-7">
            <Siren size={24} className="text-rose-alert" />
            <h3 className="mt-3 text-[1.25rem] text-rose-alert">
              Emergency SOS
            </h3>
            <p className="mt-2 text-[.92rem] leading-relaxed text-ink-soft">
              Dispatches the nearest verified partner and alerts every contact
              on your parent's file. Median dispatch is under 12 minutes.
            </p>
            <Button to="/app/emergency" variant="danger" size="sm" full className="mt-5">
              Open emergency
            </Button>
          </Card>

          <Card className="p-7">
            <h3 className="text-[1.2rem]">Quick actions</h3>
            <div className="mt-4 space-y-2.5">
              <Button to="/app/requests/new" variant="outline" size="sm" full>
                Post a request
              </Button>
              <Button to="/app/elders" variant="outline" size="sm" full>
                Manage parent profiles
              </Button>
              <Button to="/app/wallet" variant="outline" size="sm" full>
                Top up care wallet
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}
