import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bell, CheckCheck } from 'lucide-react'

import { PageTitle } from '../../components/app/AppShell'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { EmptyState, ErrorNote, Skeleton } from '../../components/ui/States'
import { useAuth } from '../../context/useAuth'
import { useToast } from '../../components/ui/toast-context'
import { supabase } from '../../lib/supabase'
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '../../lib/api'
import { timeAgo } from '../../lib/format'
import type { NotificationRecord } from '../../types/app'

export default function NotificationsPage() {
  const { profile } = useAuth()
  const toast = useToast()
  const userId = profile?.id

  const [items, setItems] = useState<NotificationRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!userId) return
    const { data, error: readError } = await fetchNotifications(userId)
    if (readError) setError(readError)
    setItems(data ?? [])
    setLoading(false)
  }, [userId])

  useEffect(() => {
    void load()
    if (!userId) return

    // Live, rather than the prototype's on-page-load fetch.
    const channel = supabase
      .channel(`notifications-${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${userId}`,
        },
        () => void load()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [load, userId])

  const unread = items.filter((item) => !item.read)

  async function readAll() {
    if (!userId) return
    const { error: writeError } = await markAllNotificationsRead(userId)
    if (writeError) {
      toast.error(writeError)
      return
    }
    void load()
  }

  return (
    <>
      <PageTitle
        title="Notifications"
        subtitle="Everything that has happened around your account, newest first."
        action={
          unread.length > 0 ? (
            <Button variant="outline" onClick={() => void readAll()}>
              <CheckCheck size={17} /> Mark all read
            </Button>
          ) : undefined
        }
      />

      {error && (
        <div className="mb-5">
          <ErrorNote>{error}</ErrorNote>
        </div>
      )}

      {loading ? (
        <Card className="space-y-4 p-6">
          {[0, 1, 2, 3].map((index) => (
            <Skeleton key={index} className="h-14 w-full" />
          ))}
        </Card>
      ) : items.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="Nothing yet"
          body="When a partner accepts a request, starts a visit or completes one, it appears here — and on your phone."
        />
      ) : (
        <Card className="divide-y divide-sand overflow-hidden">
          {items.map((item) => (
            <div
              key={item.id}
              className={`flex items-start gap-4 p-5 transition-colors ${
                item.read ? '' : 'bg-teal-50/60'
              }`}
            >
              <span
                className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
                  item.read ? 'bg-sand' : 'bg-marigold-400'
                }`}
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <p
                  className={`text-[.97rem] leading-relaxed ${
                    item.read ? 'text-ink-soft' : 'font-medium text-ink'
                  }`}
                >
                  {item.message}
                </p>
                <p className="mt-1 text-[.8rem] text-ink-muted">
                  {timeAgo(item.created_at)}
                  {item.task_id && (
                    <>
                      {' · '}
                      <Link
                        to={`/app/requests/${item.task_id}`}
                        className="font-semibold text-teal-700 hover:underline"
                      >
                        View request
                      </Link>
                    </>
                  )}
                </p>
              </div>
              {!item.read && (
                <button
                  onClick={async () => {
                    await markNotificationRead(item.id)
                    void load()
                  }}
                  className="shrink-0 text-[.8rem] font-semibold text-teal-700 hover:underline"
                >
                  Mark read
                </button>
              )}
            </div>
          ))}
        </Card>
      )}
    </>
  )
}
