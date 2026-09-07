import type { ReactNode } from 'react'

export default function PageHero({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string
  title: ReactNode
  body?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b border-sand">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(900px 420px at 20% -20%, rgba(30,128,121,.14), transparent 60%),' +
            'radial-gradient(700px 380px at 92% 0%, rgba(232,133,58,.14), transparent 60%)',
        }}
      />
      <div className="container-x relative py-16 sm:py-20">
        <p data-reveal className="eyebrow">
          {eyebrow}
        </p>
        <h1
          data-reveal
          data-reveal-delay="60"
          className="mt-3 max-w-4xl text-[2.4rem] leading-[1.08] sm:text-[3.3rem]"
        >
          {title}
        </h1>
        {body && (
          <p
            data-reveal
            data-reveal-delay="120"
            className="mt-6 max-w-2xl text-[1.08rem] leading-relaxed text-ink-soft"
          >
            {body}
          </p>
        )}
        {children && (
          <div data-reveal data-reveal-delay="180" className="mt-9">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
