import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'

const columns = [
  {
    title: 'For families',
    links: [
      { to: '/services', label: 'What we do' },
      { to: '/how-it-works', label: 'How it works' },
      { to: '/pricing', label: 'Plans & pricing' },
      { to: '/trust', label: 'Safety & verification' },
      { to: '/register', label: 'Create an account' },
    ],
  },
  {
    title: 'For Care Partners',
    links: [
      { to: '/partners', label: 'Earn with ElderAssist' },
      { to: '/partners#requirements', label: 'Who can apply' },
      { to: '/partners#training', label: 'Training & certification' },
      { to: '/register', label: 'Apply now' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About us' },
      { to: '/investors', label: 'Investors' },
      { to: '/contact', label: 'Contact' },
      { to: '/trust#privacy', label: 'Privacy & data' },
      { to: '/trust#terms', label: 'Terms of service' },
    ],
  },
]

export default function SiteFooter() {
  return (
    <footer className="no-print bg-teal-900 text-cream/85">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-[.95rem] leading-relaxed text-cream/70">
              ElderAssist puts a verified, trained, accountable pair of hands
              within reach of every elderly parent in India whose children live
              somewhere else.
            </p>

            <div className="mt-7 space-y-2.5 text-[.9rem]">
              <a
                href="tel:1800000000"
                className="flex items-center gap-2.5 text-cream/75 hover:text-marigold-200"
              >
                <Phone size={15} className="text-marigold-300" /> 1800 000 000 ·
                24/7 care desk
              </a>
              <a
                href="mailto:care@elderassist.in"
                className="flex items-center gap-2.5 text-cream/75 hover:text-marigold-200"
              >
                <Mail size={15} className="text-marigold-300" />{' '}
                care@elderassist.in
              </a>
              <p className="flex items-start gap-2.5 text-cream/75">
                <MapPin size={15} className="mt-1 shrink-0 text-marigold-300" />
                Indiranagar, Bengaluru 560038, Karnataka, India
              </p>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="font-sans text-[.72rem] font-bold uppercase tracking-[.16em] text-marigold-300">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-[.92rem] text-cream/70 transition-colors hover:text-cream"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-cream/12 pt-7">
          <div className="flex flex-col gap-4 text-[.82rem] text-cream/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} ElderAssist Technologies Pvt. Ltd.
              All rights reserved.
            </p>
            <p className="max-w-xl sm:text-right">
              ElderAssist provides non-clinical assistance and coordination. We
              are not a healthcare provider and do not offer medical advice. In
              a medical emergency, call 112.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
