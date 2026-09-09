import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  Bell,
  CalendarPlus,
  CheckCircle2,
  ClipboardList,
  Compass,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Siren,
  User,
  Users,
  Wallet,
  X,
} from 'lucide-react'

import Logo from '../site/Logo'
import { useAuth } from '../../context/useAuth'
import { supabase } from '../../lib/supabase'
import { fetchNotifications } from '../../lib/api'
import { initials } from '../../lib/format'
import { cn } from '../../lib/cn'
import { useScrollTop } from '../../hooks/useReveal'

const familyNav = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/requests/new', label: 'Post task', icon: CalendarPlus },
  { to: '/app/requests', label: 'Posted tasks', icon: ClipboardList },
  { to: '/app/elders', label: 'Elders', icon: Users },
  { to: '/app/wallet', label: 'Payments', icon: Wallet },
  { to: '/app/emergency', label: 'Emergency', icon: Siren, alert: true },
]

const helperNav = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/available', label: 'Available tasks', icon: Compass },
  { to: '/app/assigned', label: 'Accepted tasks', icon: ClipboardList },
  { to: '/app/completed', label: 'Completed tasks', icon: CheckCircle2 },
  { to: '/app/earnings', label: 'Earnings', icon: Wallet },
  { to: '/app/emergency', label: 'Emergency alerts', icon: Siren, alert: true },
]

export default function AppShell() {
  const { profile, role, signOut } = useAuth()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [unread, setUnread] = useState(0)

  useScrollTop(location.pathname)
  useEffect(() => setOpen(false), [location.pathname])

  const userId = profile?.id

  useEffect(() => {
    if (!userId) return
    let active = true

    const load = async () => {
      const { data } = await fetchNotifications(userId)
      if (active && data) {
        setUnread(data.filter((item) => !item.read).length)
      }
    }
    load()

    const channel = supabase
      .channel(`shell-notifications-${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${userId}`,
        },
        load
      )
      .subscribe()

    return () => {
      active = false
      supabase.removeChannel(channel)
    }
  }, [userId, location.pathname])

  const nav = role === 'helper' ? helperNav : familyNav

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5">
        <Logo />
      </div>

      <p className="px-5 pb-2 pt-3 text-[.65rem] font-bold uppercase tracking-[.16em] text-ink-muted">
        {role === 'helper' ? 'Helper' : 'Family member'}
      </p>

      <nav className="flex-1 space-y-1 px-3">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[.92rem] font-semibold transition-colors',
                isActive
                  ? 'bg-teal-700 text-cream shadow-[0_8px_20px_-12px_rgba(15,76,74,.8)]'
                  : item.alert
                    ? 'text-rose-alert hover:bg-rose-tint'
                    : 'text-ink-soft hover:bg-teal-50 hover:text-teal-700'
              )
            }
          >
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 border-t border-sand p-3">
        <NavLink
          to="/app/notifications"
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[.92rem] font-semibold transition-colors',
              isActive
                ? 'bg-teal-700 text-cream'
                : 'text-ink-soft hover:bg-teal-50 hover:text-teal-700'
            )
          }
        >
          <Bell size={18} />
          Notifications
          {unread > 0 && (
            <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-marigold-400 px-1.5 text-[.7rem] font-bold text-teal-900">
              {unread > 9 ? '9+' : unread}
            </span>
          )}
        </NavLink>
        <NavLink
          to="/app/profile"
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[.92rem] font-semibold transition-colors',
              isActive
                ? 'bg-teal-700 text-cream'
                : 'text-ink-soft hover:bg-teal-50 hover:text-teal-700'
            )
          }
        >
          <User size={18} />
          Profile
        </NavLink>
        <button
          onClick={() => void signOut()}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[.92rem] font-semibold text-ink-soft transition-colors hover:bg-rose-tint hover:text-rose-alert"
        >
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-cream">
      {/* desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 border-r border-sand bg-white lg:block">
        {sidebar}
      </aside>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            className="ea-fade absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />
          <aside className="ea-rise absolute inset-y-0 left-0 w-[276px] border-r border-sand bg-white">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-5 rounded-full p-2 text-ink-muted hover:bg-cream-deep"
            >
              <X size={19} />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-sand bg-cream/85 backdrop-blur-xl">
          <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="rounded-xl p-2 text-teal-800 hover:bg-teal-50 lg:hidden"
            >
              <Menu size={21} />
            </button>

            <Link
              to="/"
              className="hidden text-[.85rem] font-semibold text-ink-muted hover:text-teal-700 sm:block"
            >
              ← Back to elderassist.in
            </Link>

            <div className="ml-auto flex items-center gap-2">
              <Link
                to="/app/notifications"
                className="relative rounded-xl p-2.5 text-ink-soft transition-colors hover:bg-teal-50 hover:text-teal-700"
                aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
              >
                <Bell size={19} />
                {unread > 0 && (
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-marigold-400 ring-2 ring-cream" />
                )}
              </Link>

              <Link
                to="/app/profile"
                className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-teal-50"
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-700 text-[.8rem] font-bold text-cream">
                  {initials(profile?.full_name)}
                </span>
                <span className="hidden text-left sm:block">
                  <span className="block text-[.85rem] font-bold leading-tight text-ink">
                    {profile?.full_name ?? 'Your account'}
                  </span>
                  <span className="block text-[.72rem] leading-tight text-ink-muted">
                    {role === 'helper' ? 'Helper' : 'Family member'}
                    {profile?.city ? ` · ${profile.city}` : ''}
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8">
          <div className="mx-auto w-full max-w-[1180px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export function PageTitle({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: React.ReactNode
}) {
  return (
    <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-[2rem] leading-tight sm:text-[2.3rem]">{title}</h1>
        {subtitle && (
          <p className="mt-2 max-w-2xl text-[.98rem] leading-relaxed text-ink-soft">
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  )
}

export function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  return (
    <div className="relative flex-1">
      <Search
        size={17}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
      />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-sand bg-white py-3 pl-11 pr-4 text-[.93rem] placeholder:text-ink-muted/70 focus:border-teal-400 focus:outline-none focus:ring-4 focus:ring-teal-100"
      />
    </div>
  )
}
