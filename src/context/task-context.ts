import { createContext } from 'react'

export interface Task {
  id: number
  title: string
  category: string
  location: string
  budget: string
  status?: 'open' | 'accepted' | 'completed'
}

export interface TaskContextType {
  tasks: Task[]
  addTask: (
    task: Omit<Task, 'id'>
  ) => void
  acceptTask: (
    id: number
  ) => void
  completeTask: (
    id: number
  ) => void
  deleteTask: (
    id: number
  ) => void
}

export const TaskContext =
  createContext<TaskContextType | null>(null)
