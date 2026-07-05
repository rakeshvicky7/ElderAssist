import { useEffect, useState } from 'react'

import DashboardLayout from '../components/dashboard/DashboardLayout'

import { supabase } from '../lib/supabase'
import { useAuth } from '../context/useAuth'
import type { NotificationRecord } from '../types/app'

interface NotificationsPageProps {
  onNavigate: (page: string) => void
}

export default function NotificationsPage({
  onNavigate,
}: NotificationsPageProps) {
  const { user } = useAuth()

  const [notifications, setNotifications] =
    useState<NotificationRecord[]>([])

  useEffect(() => {
    if (!user) {
      return
    }

    const currentUser = user

    async function fetchNotifications() {
      const {
        data,
        error,
      } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', currentUser.id)
        .order('created_at', {
          ascending: false,
        })

      if (error) {
        console.log(error)
        return
      }

      setNotifications((data as NotificationRecord[]) || [])
    }

    fetchNotifications()
  }, [user])

  return (
    <DashboardLayout onNavigate={onNavigate}>
      <div className="space-y-8">
        <h1 className="text-5xl font-bold text-gray-900">
          Notifications
        </h1>

        <div className="space-y-5">
          {notifications.length === 0 && (
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <p className="text-gray-500 text-lg">
                No notifications available
              </p>
            </div>
          )}

          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
            >
              <p className="text-lg text-gray-800">
                {notification.message}
              </p>

              <p className="mt-3 text-sm text-gray-400">
                {new Date(
                  notification.created_at
                ).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
