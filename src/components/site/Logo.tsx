import { Link } from 'react-router-dom'

export default function Logo({
  tone = 'dark',
  to = '/',
}: {
  tone?: 'dark' | 'light'
  to?: string
}) {
  const text = tone === 'light' ? 'text-cream' : 'text-teal-800'

  return (
    <Link to={to} className="group inline-flex items-center gap-2.5">
      <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[11px] bg-teal-700 transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden>
          <path
            d="M32 50.5S15.5 41.2 15.5 30.1c0-5.4 4.1-9.4 9.2-9.4 3.4 0 6 1.8 7.3 4.1 1.3-2.3 3.9-4.1 7.3-4.1 5.1 0 9.2 4 9.2 9.4C48.5 41.2 32 50.5 32 50.5Z"
            fill="#E8853A"
          />
          <path
            d="M13 33h8.5l3.2-6.6 4.6 13.4 3.6-8.4 2.3 4.1h9.8"
            fill="none"
            stroke="#FBF8F3"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={`font-display text-[1.35rem] font-600 tracking-tight ${text}`}>
        Elder<span className="text-marigold-400">Assist</span>
      </span>
    </Link>
  )
}
