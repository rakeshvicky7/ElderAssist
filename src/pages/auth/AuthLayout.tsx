import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BadgeCheck, Quote } from 'lucide-react'
import Logo from '../../components/site/Logo'

export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      {/* form side */}
      <div className="flex flex-col px-5 py-8 sm:px-10 lg:px-16">
        <Logo />
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="text-[2.1rem] leading-tight">{title}</h1>
          <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft">
            {subtitle}
          </p>
          <div className="mt-8">{children}</div>
          <div className="mt-7 text-[.93rem] text-ink-soft">{footer}</div>
        </div>
        <p className="text-[.8rem] text-ink-muted">
          <Link to="/" className="hover:text-teal-700">
            ← Back to elderassist.in
          </Link>
        </p>
      </div>

      {/* brand side */}
      <div className="relative hidden overflow-hidden bg-teal-800 lg:block">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(800px 500px at 80% 10%, rgba(232,133,58,.24), transparent 62%),' +
              'radial-gradient(600px 400px at 10% 90%, rgba(62,158,148,.32), transparent 60%)',
          }}
        />
        <div className="relative flex h-full flex-col justify-between p-14">
          <div>
            <p className="eyebrow text-marigold-300">Why families choose us</p>
            <h2 className="mt-4 max-w-md text-[2.4rem] leading-[1.1] text-cream">
              Someone reliable, twenty minutes from their door.
            </h2>
            <ul className="mt-10 space-y-4">
              {[
                'Five verification checks before a first booking',
                'Photographs, receipts and a written note on every visit',
                'Emergency dispatch in a median of 12 minutes',
                'A monthly care report you can take to their doctor',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[1rem] text-cream/80"
                >
                  <BadgeCheck
                    size={20}
                    className="mt-0.5 shrink-0 text-marigold-300"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="max-w-md rounded-[22px] border border-cream/15 bg-cream/[.07] p-7 backdrop-blur-sm">
            <Quote size={22} className="text-marigold-300" />
            <p className="mt-3 font-display text-[1.25rem] leading-snug text-cream">
              The goal is not to replace a daughter. It is to make sure that
              when she cannot be there, somebody trustworthy is.
            </p>
            <p className="mt-3 text-[.85rem] text-cream/55">
              Our founding principle
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
