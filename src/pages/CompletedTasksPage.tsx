import { useEffect, useState } from 'react'

import DashboardLayout from '../components/dashboard/DashboardLayout'
import TaskCard from '../components/TaskCard'

import { supabase } from '../lib/supabase'
import { useAuth } from '../context/useAuth'
import type { TaskRecord } from '../types/app'

interface CompletedTasksPageProps {
  onNavigate: (page: string) => void
}

export default function CompletedTasksPage({
  onNavigate,
}: CompletedTasksPageProps) {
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
          .eq('status', 'completed')
          .order('created_at', {
            ascending: false,
          })

      if (currentRole === 'family_member') {
        query =
          query.eq(
            'user_id',
            currentUser.id
          )
      } else if (currentRole === 'helper') {
        query =
          query.eq(
            'accepted_by',
            currentUser.id
          )
      }

      const {
        data,
        error,
      } = await query

      if (error) {
        console.log(error)
        return
      }

      setTasks((data as TaskRecord[]) || [])
    }

    fetchTasks()
  }, [role, user])

  return (
    <DashboardLayout onNavigate={onNavigate}>
      <div className="space-y-8">
        <h1 className="text-5xl font-bold text-gray-900">
          Completed Tasks
        </h1>

        {tasks.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl shadow-sm">
            <p className="text-gray-500 text-lg">
              No completed tasks found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                id={task.id}
                title={task.title}
                category={task.category}
                location={task.location}
                budget={task.budget}
                image_url={task.image_url ?? undefined}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
