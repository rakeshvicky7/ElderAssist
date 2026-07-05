import { useEffect, useState } from 'react'

import DashboardLayout from '../components/dashboard/DashboardLayout'
import TaskCard from '../components/TaskCard'

import { supabase } from '../lib/supabase'
import { useAuth } from '../context/useAuth'
import type { TaskRecord } from '../types/app'

interface AvailableTasksPageProps {
  onNavigate: (page: string) => void
  setSelectedTask: (task: TaskRecord) => void
}

export default function AvailableTasksPage({
  onNavigate,
  setSelectedTask,
}: AvailableTasksPageProps) {

  const [tasks, setTasks] =
    useState<TaskRecord[]>([])

  const [search, setSearch] =
    useState('')

  const [selectedCategory, setSelectedCategory] =
    useState('')

  const [sortBy, setSortBy] =
    useState('newest')

  const { user } = useAuth()

  useEffect(() => {

    async function fetchTasks() {

      const {
        data,
        error,
      } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', {
          ascending: false,
        })

      if (error) {
        console.log(error)
        return
      }

      setTasks((data || []) as TaskRecord[])
    }

    fetchTasks()

    const channel =
      supabase
        .channel('tasks-realtime')

        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'tasks',
          },

          () => {
            fetchTasks()
          }
        )

        .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }

  }, [])

  async function acceptTask(id: number) {
    if (!user) {
      alert('Please login again.')
      return
    }

    const { error } =
      await supabase
        .from('tasks')

        .update({
          status: 'accepted',

          accepted_by: user.id,

          accepted_at:
            new Date().toISOString(),
        })

        .eq('id', id)

    if (error) {
      alert(error.message)
      return
    }

    const task =
      tasks.find(
        (task) => task.id === id
      )

    if (task) {

      await supabase
        .from('notifications')
        .insert([
          {
            user_id: task.user_id,

            message:
              `Your task "${task.title}" has been accepted.`,
          },
        ])
    }

    alert('Task Accepted')

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: 'accepted',
            }
          : task
      )
    )
  }

  return (

    <DashboardLayout
      onNavigate={onNavigate}
    >

      <div className="space-y-8">

        {/* FILTERS */}

        <div className="flex flex-col xl:flex-row gap-4">

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="flex-1 p-4 border border-gray-300 rounded-xl bg-white"
          />

          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(
                e.target.value
              )
            }
            className="p-4 border border-gray-300 rounded-xl bg-white"
          >

            <option value="">
              All Categories
            </option>

            <option>
              Medical Assistance
            </option>

            <option>
              Emergency Assistance
            </option>

            <option>
              Home Maintenance
            </option>

          </select>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
            className="p-4 border border-gray-300 rounded-xl bg-white"
          >

            <option value="newest">
              Newest
            </option>

            <option value="highest-budget">
              Highest Budget
            </option>

            <option value="lowest-budget">
              Lowest Budget
            </option>

          </select>

        </div>

        {/* TASK GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {tasks

            .filter(
              (task) =>
                task.status === 'open'
                && task.user_id !== user?.id
            )

            .filter((task) =>

              task.title
                .toLowerCase()
                .includes(
                  search.toLowerCase()
                )

            )

            .filter((task) =>

              selectedCategory === ''

              ||

              task.category === selectedCategory

            )

            .sort((a, b) => {

              if (sortBy === 'highest-budget') {
                return Number(b.budget) - Number(a.budget)
              }

              if (sortBy === 'lowest-budget') {
                return Number(a.budget) - Number(b.budget)
              }

              return (
                new Date(b.created_at).getTime()
                -
                new Date(a.created_at).getTime()
              )
            })

            .map((task) => (

              <TaskCard
                key={task.id}

                id={task.id}

                title={task.title}

                category={task.category}

                location={task.location}

                budget={task.budget}

                image_url={task.image_url}

                onAccept={acceptTask}

                onViewDetails={() => {
                  setSelectedTask(task)
                  onNavigate('task-details')
                }}
              />

            ))}

        </div>

      </div>

    </DashboardLayout>
  )
}
