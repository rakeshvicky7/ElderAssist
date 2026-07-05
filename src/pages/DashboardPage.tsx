import { useEffect, useMemo, useState } from 'react'

import DashboardLayout from '../components/dashboard/DashboardLayout'

import { supabase } from '../lib/supabase'

import { useAuth } from '../context/useAuth'
import type { TaskRecord } from '../types/app'

interface DashboardPageProps {
  onNavigate: (page: string) => void
}

interface StatCardProps {
  label: string
  value: number | string
  tone: 'plain' | 'amber' | 'sky' | 'emerald'
}

const statStyles = {
  plain: 'bg-white border-gray-100 text-gray-950',
  amber: 'bg-amber-50 border-amber-100 text-orange-600',
  sky: 'bg-sky-50 border-sky-100 text-sky-600',
  emerald: 'bg-emerald-50 border-emerald-100 text-emerald-600',
}

function StatCard({
  label,
  value,
  tone,
}: StatCardProps) {
  return (
    <div className={`rounded-lg border p-5 shadow-sm ${statStyles[tone]}`}>
      <p className="text-xs font-medium text-gray-500">
        {label}
      </p>

      <p className="mt-3 text-2xl font-bold">
        {value}
      </p>
    </div>
  )
}

function parseBudget(
  value: string
) {
  const amount =
    Number(value.replace(/[^\d.]/g, ''))

  return Number.isFinite(amount)
    ? amount
    : 0
}

function formatMoney(
  amount: number
) {
  return `Rs ${amount.toLocaleString('en-IN')}`
}

export default function DashboardPage({
  onNavigate,
}: DashboardPageProps) {
  const {
    user,
    role,
  } = useAuth()

  const [tasks, setTasks] =
    useState<TaskRecord[]>([])

  useEffect(() => {
    if (!user || !role) {
      return
    }

    const currentUser = user
    const currentRole = role

    async function fetchTasks() {
      let query =
        supabase
          .from('tasks')
          .select('*')

      if (currentRole === 'family_member') {
        query =
          query.eq('user_id', currentUser.id)
      }

      const {
        data,
        error,
      } = await query

      if (error) {
        console.log(error)
        return
      }

      setTasks((data || []) as TaskRecord[])
    }

    fetchTasks()
  }, [role, user])

  const {
    totalTasks,
    openTasks,
    acceptedTasks,
    completedTasks,
    totalBudget,
    recentRequests,
  } = useMemo(() => {
    const familyTasks =
      role === 'family_member'
        ? tasks
        : tasks.filter(
            (task) =>
              task.user_id !== user?.id
          )

    const helperTasks =
      role === 'helper'
        ? tasks.filter(
            (task) =>
              task.accepted_by === user?.id
              || (
                task.status === 'open'
                && task.user_id !== user?.id
              )
          )
        : familyTasks

    const scopedTasks =
      role === 'helper'
        ? helperTasks
        : familyTasks

    return {
      totalTasks: scopedTasks.length,
      openTasks:
        scopedTasks.filter(
          (task) => task.status === 'open'
        ).length,
      acceptedTasks:
        scopedTasks.filter(
          (task) =>
            task.status === 'accepted'
            || task.status === 'in-progress'
        ).length,
      completedTasks:
        scopedTasks.filter(
          (task) => task.status === 'completed'
        ).length,
      totalBudget:
        scopedTasks.reduce(
          (total, task) =>
            total + parseBudget(task.budget || '0'),
          0
        ),
      recentRequests:
        [...scopedTasks]
          .sort(
            (a, b) =>
              new Date(b.created_at).getTime()
              - new Date(a.created_at).getTime()
          )
          .slice(0, 3),
    }
  }, [role, tasks, user])

  const completionRate =
    totalTasks > 0
      ? Math.round(
          (completedTasks / totalTasks) * 100
        )
      : 0

  const helperEarnings =
    tasks
      .filter(
        (task) =>
          task.status === 'completed'
          && task.accepted_by === user?.id
      )
      .reduce(
        (total, task) =>
          total + parseBudget(task.budget || '0'),
        0
      )

  return (
    <DashboardLayout onNavigate={onNavigate}>
      <div className="space-y-5">
        <h1 className="text-3xl font-bold text-gray-950">
          Dashboard
        </h1>

        {role === 'family_member' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              <StatCard
                label="Posted Tasks"
                value={totalTasks}
                tone="plain"
              />

              <StatCard
                label="Waiting For Helper"
                value={openTasks}
                tone="amber"
              />

              <StatCard
                label="Ongoing Care Requests"
                value={acceptedTasks}
                tone="sky"
              />

              <StatCard
                label="Care Completed"
                value={completedTasks}
                tone="emerald"
              />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-5">
              <section className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-400">
                  Family Overview
                </p>

                <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_180px]">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-950">
                      Keep care requests organized
                    </h2>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
                      This dashboard is focused on the family member workflow:
                      create requests, track helper response, and monitor care
                      progress for your loved ones.
                    </p>
                  </div>

                  <div className="border-l border-gray-100 pl-5">
                    <p className="text-xs font-medium text-gray-500">
                      Total Task Budget
                    </p>

                    <p className="mt-2 text-2xl font-bold text-gray-950">
                      {formatMoney(totalBudget)}
                    </p>

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      Based on requests you created.
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <h3 className="text-base font-bold text-gray-950">
                    Recent Requests
                  </h3>

                  <div className="mt-3 space-y-3">
                    {recentRequests.length === 0 ? (
                      <div className="rounded-md bg-gray-50 px-4 py-4 text-sm text-gray-500">
                        No requests posted yet. Start by creating your first
                        task.
                      </div>
                    ) : (
                      recentRequests.map((task) => (
                        <button
                          key={task.id}
                          onClick={() => onNavigate('my-tasks')}
                          className="flex w-full items-center justify-between rounded-md border border-gray-100 px-4 py-3 text-left hover:bg-gray-50"
                        >
                          <span>
                            <span className="block font-semibold text-gray-900">
                              {task.title}
                            </span>

                            <span className="text-xs text-gray-500">
                              {task.category} - {task.location}
                            </span>
                          </span>

                          <span className="text-xs font-semibold capitalize text-gray-600">
                            {task.status}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </section>

              <div className="space-y-5">
                <section className="rounded-lg border border-rose-100 bg-rose-50 p-6 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-rose-500">
                    Next Step
                  </p>

                  <h2 className="mt-3 text-2xl font-bold text-rose-700">
                    Need support quickly?
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-rose-600">
                    Post a care request when you need help with errands,
                    medical support, home visits, or urgent family assistance.
                  </p>

                  <button
                    onClick={() => onNavigate('post-task')}
                    className="mt-5 w-full rounded-md bg-rose-600 px-4 py-3 text-sm font-semibold text-white hover:bg-rose-700"
                  >
                    Create New Request
                  </button>
                </section>

                <section className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-gray-950">
                    Quick Actions
                  </h2>

                  <div className="mt-4 space-y-3">
                    <button
                      onClick={() => onNavigate('my-tasks')}
                      className="w-full rounded-md bg-gray-950 px-4 py-3 text-sm font-semibold text-white hover:bg-gray-800"
                    >
                      View Posted Tasks
                    </button>

                    <button
                      onClick={() => onNavigate('notifications')}
                      className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                    >
                      Open Notifications
                    </button>

                    <button
                      onClick={() => onNavigate('profile')}
                      className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                    >
                      Manage Profile
                    </button>
                  </div>
                </section>
              </div>
            </div>
          </>
        )}

        {role === 'helper' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              <StatCard
                label="Available Tasks"
                value={openTasks}
                tone="plain"
              />

              <StatCard
                label="Active Tasks"
                value={acceptedTasks}
                tone="amber"
              />

              <StatCard
                label="Completed Tasks"
                value={completedTasks}
                tone="emerald"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <section className="rounded-lg border border-purple-100 bg-purple-50 p-6 shadow-sm">
                <p className="text-sm font-medium text-purple-700">
                  Total Earnings
                </p>

                <h2 className="mt-4 text-3xl font-bold text-purple-700">
                  {formatMoney(helperEarnings)}
                </h2>
              </section>

              <section className="rounded-lg border border-indigo-100 bg-indigo-50 p-6 shadow-sm">
                <p className="text-sm font-medium text-indigo-700">
                  Completion Rate
                </p>

                <h2 className="mt-4 text-3xl font-bold text-indigo-700">
                  {completionRate}%
                </h2>
              </section>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  )
}
