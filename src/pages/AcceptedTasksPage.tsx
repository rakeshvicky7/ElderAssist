import { useEffect, useState } from 'react'

import DashboardLayout from '../components/dashboard/DashboardLayout'
import TaskCard from '../components/TaskCard'

import { supabase } from '../lib/supabase'
import { useAuth } from '../context/useAuth'
import type { TaskRecord } from '../types/app'

interface AcceptedTasksPageProps {
  onNavigate: (page: string) => void
  setSelectedTask: (task: TaskRecord) => void
}

export default function AcceptedTasksPage({
  onNavigate,
  setSelectedTask,
}: AcceptedTasksPageProps) {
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
        .eq('status', 'accepted')
        .eq('accepted_by', currentUser.id)
        .order('accepted_at', {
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
        .channel('accepted-tasks-realtime')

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

  }, [user])

  async function completeTask(id: number) {
    const task =
      tasks.find(
        (item) => item.id === id
      )

    const { error } =
      await supabase
        .from('tasks')
        .update({
          status: 'completed',
          completed_at:
            new Date().toISOString(),
        })
        .eq('id', id)

    if (error) {
      alert(error.message)
      return
    }

    if (task) {
      await supabase
        .from('notifications')
        .insert([
          {
            user_id: task.user_id,
            message:
              `Your task "${task.title}" has been completed.`,
          },
        ])
    }

    setTasks((prevTasks) =>
      prevTasks.filter(
        (item) => item.id !== id
      )
    )
  }

  return (

    <DashboardLayout
      
      onNavigate={onNavigate}
    >

      <div className="space-y-8">

        {/* EMPTY STATE */}

        {tasks.length === 0 && (

          <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 text-center">

            <h2 className="text-2xl font-bold text-gray-800">
              No Accepted Tasks
            </h2>

            <p className="mt-3 text-gray-500">
              Accepted tasks will appear here.
            </p>

          </div>

        )}

        {/* TASK GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {tasks.map((task) => (

            <TaskCard
              key={task.id}

              id={task.id}

              title={task.title}

              category={task.category}

              location={task.location}

              budget={task.budget}

              image_url={task.image_url}

              onComplete={completeTask}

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
