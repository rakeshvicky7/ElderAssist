import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Landmark,
  Plus,
  Receipt,
  Wallet,
} from 'lucide-react'

import { PageTitle } from '../../components/app/AppShell'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import StatTile from '../../components/app/StatTile'
import { EmptyState } from '../../components/ui/States'
import { useAuth } from '../../context/useAuth'
import { useToast } from '../../components/ui/toast-context'
import {
  addWalletTransaction,
  fetchTasksForFamily,
  fetchTasksForHelper,
  fetchWallet,
  isMissingSchema,
} from '../../lib/api'
import { inr, longDate, parseBudget } from '../../lib/format'
import type { TaskRecord, WalletTransaction } from '../../types/app'
import { cn } from '../../lib/cn'

const topUps = [1000, 2500, 5000, 10000]

export default function WalletPage({ mode }: { mode: 'family' | 'helper' }) {
  const { profile } = useAuth()
  const toast = useToast()
  const userId = profile?.id

  const [rows, setRows] = useState<WalletTransaction[]>([])
  const [tasks, setTasks] = useState<TaskRecord[]>([])
  const [schemaMissing, setSchemaMissing] = useState(false)
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState(2500)
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    if (!userId) return
    const wallet = await fetchWallet(userId)
    if (wallet.error && isMissingSchema(wallet.error)) setSchemaMissing(true)
    setRows(wallet.data ?? [])

    const taskResult =
      mode === 'family'
        ? await fetchTasksForFamily(userId)
        : await fetchTasksForHelper(userId)
    setTasks(taskResult.data ?? [])
  }, [mode, userId])

  useEffect(() => {
    void load()
  }, [load])

  const totals = useMemo(() => {
    const completed = tasks.filter((task) => task.status === 'completed')
    const gross = completed.reduce(
      (sum, task) => sum + parseBudget(task.final_amount ?? task.budget),
      0
    )
    const topped = rows
      .filter((row) => row.kind === 'topup')
      .reduce((sum, row) => sum + Number(row.amount), 0)
    const charged = rows
      .filter((row) => row.kind === 'charge')
      .reduce((sum, row) => sum + Number(row.amount), 0)

    return {
      gross,
      helperShare: gross,
      balance: topped - charged,
      visits: completed.length,
      pending: tasks.filter((task) =>
        ['accepted', 'en-route', 'in-progress'].includes(task.status)
      ).length,
    }
  }, [rows, tasks])

  async function topUp() {
    if (!userId) return
    setBusy(true)
    const { error } = await addWalletTransaction({
      user_id: userId,
      amount,
      kind: 'topup',
      description: `Wallet top-up · ${inr(amount)}`,
    })
    setBusy(false)
    if (error) {
      toast.error(
        isMissingSchema(error)
          ? 'The wallet table is not in this database yet. Apply db/07_platform_upgrade.sql.'
          : error
      )
      return
    }
    setOpen(false)
    toast.success(`${inr(amount)} added to your care wallet.`)
    void load()
  }

  if (mode === 'helper') {
    return (
      <>
        <PageTitle
          title="Earnings"
          subtitle="You receive the full amount the family posted for each task. Materials you buy are reimbursed on top, against the bill you attach."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile
            label="Total earned"
            value={inr(totals.helperShare)}
            icon={Wallet}
            tone="teal"
            note="Completed tasks, all time"
          />
          <StatTile
            label="Tasks completed"
            value={totals.visits}
            icon={Receipt}
            tone="success"
          />
          <StatTile
            label="In progress"
            value={totals.pending}
            icon={ArrowUpRight}
            tone="marigold"
            note="Not yet payable"
          />
          <StatTile
            label="Average per task"
            value={
              totals.visits
                ? inr(totals.helperShare / totals.visits)
                : inr(0)
            }
            icon={Landmark}
            tone="violet"
          />
        </div>

        <Card className="mt-5 p-7">
          <h2 className="text-[1.3rem]">Completed tasks</h2>
          {totals.visits === 0 ? (
            <div className="mt-5">
              <EmptyState
                icon={Wallet}
                title="No earnings yet"
                body="Accept and complete your first task and it will appear here, with the exact amount payable."
                actionLabel="Available tasks"
                actionTo="/app/available"
              />
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-sand">
              {tasks
                .filter((task) => task.status === 'completed')
                .map((task) => (
                  <li
                    key={task.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-4"
                  >
                    <div>
                      <p className="font-semibold text-ink">{task.title}</p>
                      <p className="text-[.83rem] text-ink-muted">
                        {task.category} · {longDate(task.completed_at)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-[1.2rem] font-600 text-teal-700">
                        {inr(
                          parseBudget(task.final_amount ?? task.budget)
                        )}
                      </p>
                      <p className="text-[.76rem] text-ink-muted">
                        of {inr(parseBudget(task.final_amount ?? task.budget))}
                      </p>
                    </div>
                  </li>
                ))}
            </ul>
          )}
        </Card>
      </>
    )
  }

  return (
    <>
      <PageTitle
        title="Payments"
        subtitle="What you have posted, what has been settled, and a balance you can pre-load so a helper never has to wait for you to wake up in another time zone."
        action={
          <Button onClick={() => setOpen(true)}>
            <Plus size={17} /> Add money
          </Button>
        }
      />

      {schemaMissing && (
        <Card className="mb-5 border-marigold-200 bg-marigold-50 p-5">
          <p className="text-[.92rem] leading-relaxed text-ink-soft">
            <strong className="font-semibold text-ink">
              Wallet storage is not provisioned on this database.
            </strong>{' '}
            Apply <code className="rounded bg-white px-1.5 py-0.5 text-[.85em]">db/07_platform_upgrade.sql</code>{' '}
            to your Supabase project to enable it. Everything else on this page
            is derived from your request history and works regardless.
          </p>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="Wallet balance"
          value={inr(Math.max(0, totals.balance))}
          icon={Wallet}
          tone="teal"
        />
        <StatTile
          label="Spent on tasks"
          value={inr(totals.gross)}
          icon={Receipt}
          tone="violet"
          note="Completed tasks"
        />
        <StatTile
          label="Tasks completed"
          value={totals.visits}
          icon={ArrowDownLeft}
          tone="success"
        />
        <StatTile
          label="Committed"
          value={totals.pending}
          icon={ArrowUpRight}
          tone="marigold"
          note="Tasks under way"
        />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Card className="p-7">
          <h2 className="text-[1.3rem]">Transactions</h2>
          {rows.length === 0 ? (
            <div className="mt-5">
              <EmptyState
                icon={Wallet}
                title="No transactions yet"
                body="Top up your wallet so helpers can make small purchases on your behalf without waiting for approval."
                actionLabel="Add money"
                onAction={() => setOpen(true)}
              />
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-sand">
              {rows.map((row) => (
                <li
                  key={row.id}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn(
                        'grid h-10 w-10 place-items-center rounded-xl',
                        row.kind === 'topup'
                          ? 'bg-emerald-50 text-emerald-600'
                          : 'bg-cream-deep text-ink-soft'
                      )}
                    >
                      {row.kind === 'topup' ? (
                        <ArrowDownLeft size={18} />
                      ) : (
                        <ArrowUpRight size={18} />
                      )}
                    </span>
                    <div>
                      <p className="font-semibold text-ink">
                        {row.description}
                      </p>
                      <p className="text-[.82rem] text-ink-muted">
                        {longDate(row.created_at)}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'font-display text-[1.15rem] font-600',
                      row.kind === 'topup' ? 'text-emerald-600' : 'text-ink'
                    )}
                  >
                    {row.kind === 'topup' ? '+' : '−'}
                    {inr(Number(row.amount))}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-7">
          <h2 className="text-[1.3rem]">Paying from abroad</h2>
          <ul className="mt-4 space-y-3 text-[.93rem] leading-relaxed text-ink-soft">
            {[
              'Cards issued anywhere, UPI, and Indian net banking',
              'Charged in your local currency at the day’s rate, with no markup',
              'All settlement to helpers happens in India',
              'Unused balance refundable to source within seven working days',
            ].map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {['Visa', 'Mastercard', 'UPI', 'Net banking', 'Amex'].map(
              (method) => (
                <Badge key={method} tone="neutral">
                  {method}
                </Badge>
              )
            )}
          </div>
        </Card>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add money to your balance"
        description="A balance means a helper can buy medicines immediately, without a call to you at 3 a.m."
      >
        <div className="grid grid-cols-2 gap-3">
          {topUps.map((value) => (
            <button
              key={value}
              onClick={() => setAmount(value)}
              aria-pressed={amount === value}
              className={cn(
                'rounded-xl border p-4 text-center font-display text-[1.3rem] font-600 transition-all',
                amount === value
                  ? 'border-teal-600 bg-teal-50 text-teal-700 ring-2 ring-teal-600/20'
                  : 'border-sand bg-white text-ink hover:border-teal-300'
              )}
            >
              {inr(value)}
            </button>
          ))}
        </div>

        <p className="mt-5 flex items-start gap-2.5 rounded-xl bg-cream-deep p-4 text-[.86rem] leading-relaxed text-ink-soft">
          <CreditCard size={16} className="mt-0.5 shrink-0 text-teal-600" />
          This demonstration records the top-up against your account. Connecting
          a live payment gateway (Razorpay or Stripe) is a configuration step,
          not a code change — the ledger it writes to is already here.
        </p>

        <Button full className="mt-5" onClick={() => void topUp()} disabled={busy}>
          {busy ? 'Adding…' : `Add ${inr(amount)}`}
        </Button>
      </Modal>
    </>
  )
}
