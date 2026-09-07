import { ArrowRight, Check } from 'lucide-react'
import { icon as lookupIcon } from '../../lib/icons'
import PageHero from '../../components/site/PageHero'
import { Section, SectionHead } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { PARTNER_BENEFITS, VERIFICATION_STEPS } from '../../data/content'

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Become a Care Partner"
        title="Good work, near your home, that someone is genuinely grateful for"
        body="Care Partners are local residents who spend a few hours a day helping elderly people in their own neighbourhood — and get paid properly, weekly, for doing it."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button to="/register" size="lg">
            Apply to become a partner <ArrowRight size={18} />
          </Button>
          <Button href="tel:1800000000" variant="outline" size="lg">
            Call 1800 000 000
          </Button>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PARTNER_BENEFITS.map((benefit, index) => {
            const Icon = lookupIcon(benefit.icon)
            return (
              <Card
                key={benefit.title}
                hover
                className="p-7"
                {...({
                  'data-reveal': '',
                  'data-reveal-delay': String((index % 3) * 80),
                } as Record<string, string>)}
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-marigold-50 text-marigold-500">
                  <Icon size={23} />
                </span>
                <h2 className="mt-5 text-[1.22rem] leading-snug">
                  {benefit.title}
                </h2>
                <p className="mt-2.5 text-[.95rem] leading-relaxed text-ink-soft">
                  {benefit.body}
                </p>
              </Card>
            )
          })}
        </div>
      </Section>

      <Section tone="deep" id="requirements">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="Who can apply"
              title="The bar, and why it is where it is"
              body="We turn down roughly two applicants in three. That is not selectiveness for its own sake — every family on the other side is trusting us with a parent they cannot check on themselves."
            />
            <ul className="mt-8 space-y-3">
              {[
                'Aged 21 or above, resident in a city we operate in',
                'Aadhaar and PAN in your own name',
                'A clean police verification',
                'A smartphone with a working camera and data connection',
                'Able to read and write in English or the local language',
                'Two contactable references',
                'Available for at least 12 hours a week',
              ].map((item) => (
                <li
                  key={item}
                  data-reveal
                  className="flex items-start gap-3 text-[.97rem] text-ink"
                >
                  <Check size={17} className="mt-1 shrink-0 text-teal-600" />
                  {item}
                </li>
              ))}
            </ul>
            <p data-reveal className="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 text-[.94rem] leading-relaxed text-teal-800">
              <strong className="font-semibold">
                No prior care experience is required.
              </strong>{' '}
              Roughly half our partners come from retail, delivery or homemaking
              backgrounds. Training is provided, paid for, and mandatory.
            </p>
          </div>

          <div id="training">
            <SectionHead
              eyebrow="What happens next"
              title="From application to first booking"
            />
            <div className="mt-8 space-y-3">
              {VERIFICATION_STEPS.map((step, index) => (
                <div
                  key={step.step}
                  data-reveal
                  data-reveal-delay={String(index * 70)}
                  className="flex gap-4 rounded-[18px] border border-sand bg-white p-5"
                >
                  <span className="font-display text-[1.5rem] font-600 leading-none text-marigold-300">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="text-[1.08rem]">{step.title}</h3>
                    <p className="mt-1.5 text-[.9rem] leading-relaxed text-ink-soft">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
              <p className="pt-2 text-[.88rem] text-ink-muted">
                Typical time from application to first booking: 9–14 days,
                most of it waiting on police verification.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="teal">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr]">
          <SectionHead
            light
            eyebrow="Earnings"
            title="What partners actually take home"
            body="You keep 68% of every booking — above what ride-hailing and delivery platforms pay in the same cities. Paid weekly, to your bank account, with a statement you can show a landlord or a bank."
          />
          <div data-reveal className="rounded-[22px] border border-cream/15 bg-cream/[.07] p-8 backdrop-blur-sm">
            {[
              ['Part-time · 12 hrs/week', '₹8,000 – ₹14,000'],
              ['Regular · 25 hrs/week', '₹18,000 – ₹28,000'],
              ['Full-time · 40 hrs/week', '₹30,000 – ₹42,000'],
            ].map(([label, range]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 border-b border-cream/12 py-4 last:border-0"
              >
                <span className="text-[.92rem] text-cream/70">{label}</span>
                <span className="font-display text-[1.25rem] font-600 text-marigold-300">
                  {range}
                </span>
              </div>
            ))}
            <p className="mt-4 text-[.8rem] leading-relaxed text-cream/50">
              Per month, before incentives, based on prevailing per-visit rates
              in our live cities. Actual earnings vary with location, ratings
              and the mix of services accepted.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
