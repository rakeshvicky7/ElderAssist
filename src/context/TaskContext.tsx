import {
  useEffect,
  useState,
} from 'react'

import type { ReactNode } from 'react'

import {
  TaskContext,
  type Task,
} from './task-context'

export function TaskProvider({
  children,
}: {
  children: ReactNode
}) {

  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks =
      localStorage.getItem('elderassist-tasks')

    if (savedTasks) {
      return JSON.parse(savedTasks)
    }

    return [
      {
        id: 1,
        title: 'Medicine Pickup',
        category: 'Medical Assistance',
        location: 'Hyderabad',
        budget: '₹500',
status: 'open',
      },
    ]
  })

  useEffect(() => {
    localStorage.setItem(
      'elderassist-tasks',
      JSON.stringify(tasks)
    )
  }, [tasks])

  function addTask(
    task: Omit<Task, 'id'>
  ) {
    setTasks((prev) => [
      ...prev,
      {
  id: Date.now(),
  status: 'open',
  ...task,
}
    ])
  }

 function acceptTask(id: number) {
  setTasks((prev) =>
    prev.map((task) =>
      task.id === id
        ? { ...task, status: 'accepted' }
        : task
    )
  )
}
function completeTask(id: number) {
  setTasks((prev) =>
    prev.map((task) =>
      task.id === id
        ? { ...task, status: 'completed' }
        : task
    )
  )
}

  function deleteTask(id: number) {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    )
  }

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        acceptTask,
        completeTask,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  )
}
