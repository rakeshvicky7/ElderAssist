import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { demoCurrentRole, demoSignInAs } from './mockSupabase'

/**
 * Only present in the standalone demo build. Lets a reader jump straight
 * into either side of the marketplace without inventing credentials.
 */
export default function DemoBar() {
  const navigate = useNavigate()
  const [role, setRole] = useState<string | null>(null)
  const [open, setOpen] = useState(true)

  useEffect(() => {
    const tick = () => setRole(demoCurrentRole())
    tick()
    const id = window.setInterval(tick, 700)
    return () => window.clearInterval(id)
  }, [])

  /* Signing in flows through AuthContext's async session handling, so the
     route change has to wait for that state to land — otherwise the
     protected route redirects to /login before the user exists. */
  const go = async (next: 'family_member' | 'helper') => {
    demoSignInAs(next)
    await new Promise((resolve) => window.setTimeout(resolve, 350))
    navigate('/app', { replace: true })
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-[95] rounded-full bg-ink px-4 py-2.5 text-[.78rem] font-bold text-cream shadow-lg"
      >
        Demo controls
      </button>
    )
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-[95] w-[min(94vw,42rem)] -translate-x-1/2 rounded-2xl border border-white/12 bg-ink/95 p-3 text-cream shadow-[0_24px_60px_-20px_rgba(14,27,26,.7)] backdrop-blur-lg">
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:justify-between">
        <p className="px-1 text-[.78rem] leading-snug text-cream/70">
          <span className="font-bold text-marigold-300">Interactive demo</span>
          {' · '}sample data, nothing is saved
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => navigate('/')}
            className="rounded-full border border-cream/20 px-3.5 py-1.5 text-[.78rem] font-bold hover:bg-cream/10"
          >
            Website
          </button>
          <button
            onClick={() => void go('family_member')}
            className={`rounded-full px-3.5 py-1.5 text-[.78rem] font-bold transition-colors ${
              role === 'family_member'
                ? 'bg-marigold-400 text-teal-900'
                : 'border border-cream/20 hover:bg-cream/10'
            }`}
          >
            Family app
          </button>
          <button
            onClick={() => void go('helper')}
            className={`rounded-full px-3.5 py-1.5 text-[.78rem] font-bold transition-colors ${
              role === 'helper'
                ? 'bg-marigold-400 text-teal-900'
                : 'border border-cream/20 hover:bg-cream/10'
            }`}
          >
            Care Partner app
          </button>
          <button
            onClick={() => setOpen(false)}
            aria-label="Hide demo controls"
            className="rounded-full px-2 py-1.5 text-[.78rem] text-cream/50 hover:text-cream"
          >
            Hide
          </button>
        </div>
      </div>
    </div>
  )
}
