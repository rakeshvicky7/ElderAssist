import { useState, useEffect, useCallback } from 'react'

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
  const [page, setPageState] =
    useState('home')

  const [selectedTask, setSelectedTask] =
    useState<TaskRecord | null>(null)

  // Push a history entry on every in-app navigation so the browser
  // back button steps back through pages instead of exiting the site.
  const navigate = useCallback((newPage: string) => {
    window.history.pushState({ page: newPage }, '')
    setPageState(newPage)
  }, [])

  useEffect(() => {
    // Stamp the initial page into history state so the very first
    // popstate event (back from page 2 → page 1) has a state to read.
    window.history.replaceState({ page: 'home' }, '')

    const handlePopState = (event: PopStateEvent) => {
      setPageState(event.state?.page ?? 'home')
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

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
        onNavigate={navigate}
      />
    )
  }

  if (currentPage === 'login') {
    return (
      <LoginPage
        onNavigate={navigate}
      />
    )
  }

  if (currentPage === 'register') {
    return (
      <RegisterPage
        onNavigate={navigate}
      />
    )
  }

  if (currentPage !== 'home' && !user) {
    return (
      <HomePage
        onNavigate={navigate}
      />
    )
  }

  if (currentPage === 'dashboard') {
    return (
      <DashboardPage
        key={`${accountKey}-dashboard`}
        onNavigate={navigate}
      />
    )
  }

  if (currentPage === 'post-task') {
    return (
      <PostTaskPage
        key={`${accountKey}-post-task`}
        onNavigate={navigate}
      />
    )
  }

  if (currentPage === 'available-tasks') {
    return (
      <AvailableTasksPage
        key={`${accountKey}-available-tasks`}
        onNavigate={navigate}
        setSelectedTask={setSelectedTask}
      />
    )
  }

  if (currentPage === 'accepted-tasks') {
    return (
      <AcceptedTasksPage
        key={`${accountKey}-accepted-tasks`}
        onNavigate={navigate}
        setSelectedTask={setSelectedTask}
      />
    )
  }

  if (currentPage === 'my-tasks') {
    return (
      <MyTasksPage
        key={`${accountKey}-my-tasks`}
        onNavigate={navigate}
      />
    )
  }

  if (currentPage === 'completed-tasks') {
    return (
      <CompletedTasksPage
        key={`${accountKey}-completed-tasks`}
        onNavigate={navigate}
      />
    )
  }

  if (currentPage === 'notifications') {
    return (
      <NotificationsPage
        key={`${accountKey}-notifications`}
        onNavigate={navigate}
      />
    )
  }

  if (currentPage === 'profile') {
    return (
      <ProfilePage
        key={`${accountKey}-profile`}
        onNavigate={navigate}
      />
    )
  }

  if (currentPage === 'elders') {
    return (
      <EldersPage
        key={`${accountKey}-elders`}
        onNavigate={navigate}
      />
    )
  }

  if (currentPage === 'emergency') {
    return (
      <EmergencyPage
        key={`${accountKey}-emergency`}
        onNavigate={navigate}
      />
    )
  }

  if (currentPage === 'task-details') {
    return (
      <TaskDetailsPage
        key={`${accountKey}-task-details`}
        onNavigate={navigate}
        task={selectedTask}
      />
    )
  }

  return (
    <HomePage
      onNavigate={navigate}
    />
  )
}

export default App
