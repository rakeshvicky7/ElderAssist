import { useState } from 'react'

import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import PostTaskPage from './pages/PostTaskPage'
import AvailableTasksPage from './pages/AvailableTasksPage'
import AcceptedTasksPage from './pages/AcceptedTasksPage'
import ProfilePage from './pages/ProfilePage'
import MyTasksPage from './pages/MyTasksPage'
import NotificationsPage from './pages/NotificationsPage'
import TaskDetailsPage from './pages/TaskDetailsPage'
import CompletedTasksPage from './pages/CompletedTasksPage'
import EldersPage from './pages/EldersPage'
import EmergencyPage from './pages/EmergencyPage'

import { useAuth } from './context/useAuth'
import type { TaskRecord } from './types/app'

const helperPages = new Set([
  'dashboard',
  'available-tasks',
  'accepted-tasks',
  'notifications',
  'profile',
  'task-details',
  'completed-tasks',
  'emergency',
])

const familyPages = new Set([
  'dashboard',
  'post-task',
  'my-tasks',
  'notifications',
  'profile',
  'task-details',
  'completed-tasks',
  'elders',
  'emergency',
])

function App() {
  const [page, setPage] =
    useState('home')

  const [selectedTask, setSelectedTask] =
    useState<TaskRecord | null>(null)

  const {
    user,
    loading,
    role,
  } = useAuth()

  const allowedPages =
    role === 'family_member'
      ? familyPages
      : helperPages

  const currentPage =
    user && role && !allowedPages.has(page)
      ? 'dashboard'
      : page

  const accountKey =
    user && role
      ? `${user.id}-${role}`
      : 'guest'

  if (loading || (user && !role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-3xl font-bold text-gray-900">
          Preparing your account...
        </h1>
      </div>
    )
  }

  if (
    user
    && (
      currentPage === 'login'
      || currentPage === 'register'
      || currentPage === 'home'
    )
  ) {
    return (
      <DashboardPage
        key={`${accountKey}-dashboard`}
        onNavigate={setPage}
      />
    )
  }

  if (currentPage === 'login') {
    return (
      <LoginPage
        onNavigate={setPage}
      />
    )
  }

  if (currentPage === 'register') {
    return (
      <RegisterPage
        onNavigate={setPage}
      />
    )
  }

  if (currentPage !== 'home' && !user) {
    return (
      <HomePage
        onNavigate={setPage}
      />
    )
  }

  if (currentPage === 'dashboard') {
    return (
      <DashboardPage
        key={`${accountKey}-dashboard`}
        onNavigate={setPage}
      />
    )
  }

  if (currentPage === 'post-task') {
    return (
      <PostTaskPage
        key={`${accountKey}-post-task`}
        onNavigate={setPage}
      />
    )
  }

  if (currentPage === 'available-tasks') {
    return (
      <AvailableTasksPage
        key={`${accountKey}-available-tasks`}
        onNavigate={setPage}
        setSelectedTask={setSelectedTask}
      />
    )
  }

  if (currentPage === 'accepted-tasks') {
    return (
      <AcceptedTasksPage
        key={`${accountKey}-accepted-tasks`}
        onNavigate={setPage}
        setSelectedTask={setSelectedTask}
      />
    )
  }

  if (currentPage === 'my-tasks') {
    return (
      <MyTasksPage
        key={`${accountKey}-my-tasks`}
        onNavigate={setPage}
      />
    )
  }

  if (currentPage === 'completed-tasks') {
    return (
      <CompletedTasksPage
        key={`${accountKey}-completed-tasks`}
        onNavigate={setPage}
      />
    )
  }

  if (currentPage === 'notifications') {
    return (
      <NotificationsPage
        key={`${accountKey}-notifications`}
        onNavigate={setPage}
      />
    )
  }

  if (currentPage === 'profile') {
    return (
      <ProfilePage
        key={`${accountKey}-profile`}
        onNavigate={setPage}
      />
    )
  }

  if (currentPage === 'elders') {
    return (
      <EldersPage
        key={`${accountKey}-elders`}
        onNavigate={setPage}
      />
    )
  }

  if (currentPage === 'emergency') {
    return (
      <EmergencyPage
        key={`${accountKey}-emergency`}
        onNavigate={setPage}
      />
    )
  }

  if (currentPage === 'task-details') {
    return (
      <TaskDetailsPage
        key={`${accountKey}-task-details`}
        onNavigate={setPage}
        task={selectedTask}
      />
    )
  }

  return (
    <HomePage
      onNavigate={setPage}
    />
  )
}

export default App
