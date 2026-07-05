import { useEffect, useState } from 'react'

import DashboardLayout from '../components/dashboard/DashboardLayout'
import TaskCard from '../components/TaskCard'

import { supabase } from '../lib/supabase'
import { useAuth } from '../context/useAuth'
import type { TaskRecord } from '../types/app'

interface MyTasksPageProps {
  onNavigate: (page: string) => void
}

export default function MyTasksPage({
  onNavigate,
}: MyTasksPageProps) {

  const { user } = useAuth()

  const [tasks, setTasks] =
    useState<TaskRecord[]>([])

  useEffect(() => {
    if (!user) {
      return
    }

    const currentUser = user

    async function fetchTasks() {
      const {
        data,
        error,
      } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', currentUser.id)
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

  }, [user])

  return (

    <DashboardLayout
      onNavigate={onNavigate}
    >

      <div className="space-y-8">

        <h1 className="text-5xl font-bold text-gray-900">
          My Tasks
        </h1>

        {tasks.length === 0 ? (

          <div className="bg-white p-10 rounded-2xl shadow-sm">

            <p className="text-gray-500 text-lg">
              No tasks found.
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

                image_url={task.image_url}
              />

            ))}

          </div>

        )}

      </div>

    </DashboardLayout>
  )
}
