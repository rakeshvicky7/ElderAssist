import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import Logo from './Logo'
import Button from '../ui/Button'
import { useAuth } from '../../context/useAuth'
import { cn } from '../../lib/cn'

const links = [
  { to: '/services', label: 'Services' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/trust', label: 'Safety' },
  { to: '/partners', label: 'Become a partner' },
  { to: '/investors', label: 'Investors' },
]

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { user } = useAuth()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <>
      <div className="no-print bg-teal-800 text-cream">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-6 gap-y-1 py-2 text-[.8rem]">
          <span className="opacity-90">
            Live in 9 Indian cities · Care desk open 24/7
          </span>
          <a
            href="tel:1800000000"
            className="inline-flex items-center gap-1.5 font-semibold text-marigold-200 hover:text-marigold-100"
          >
            <Phone size={13} /> 1800 000 000
          </a>
        </div>
      </div>

      <header
        className={cn(
          'no-print sticky top-0 z-50 transition-all duration-300',
          scrolled
            ? 'border-b border-sand bg-cream/85 backdrop-blur-xl shadow-[0_4px_20px_-14px_rgba(14,27,26,.4)]'
            : 'border-b border-transparent bg-cream'
        )}
      >
        <nav className="container-x flex items-center justify-between gap-4 py-3.5">
          <Logo />

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3.5 py-2 text-[.9rem] font-semibold transition-colors',
                    isActive
                      ? 'bg-teal-50 text-teal-700'
                      : 'text-ink-soft hover:bg-teal-50/70 hover:text-teal-700'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            {user ? (
              <Button to="/app" size="sm">
                Open dashboard
              </Button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-full px-4 py-2 text-[.9rem] font-semibold text-ink-soft hover:text-teal-700"
                >
                  Log in
                </Link>
                <Button to="/register" size="sm">
                  Get started
                </Button>
              </>
            )}
          </div>

          <button
            className="rounded-full p-2.5 text-teal-800 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {open && (
          <div className="ea-fade border-t border-sand bg-cream px-5 pb-6 pt-3 lg:hidden">
            <div className="flex flex-col">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      'border-b border-sand/60 py-3.5 text-[1.05rem] font-semibold',
                      isActive ? 'text-teal-700' : 'text-ink-soft'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-2.5">
              {user ? (
                <Button to="/app" full>
                  Open dashboard
                </Button>
              ) : (
                <>
                  <Button to="/register" full>
                    Get started
                  </Button>
                  <Button to="/login" variant="outline" full>
                    Log in
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  )
}
