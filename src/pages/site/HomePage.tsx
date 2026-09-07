import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  CalendarPlus,
  Check,
  ChevronDown,
  Clock,
  Eye,
  FileCheck2,
  Languages,
  MapPin,
  ShieldCheck,
  Siren,
  Sparkles,
  UserPlus,
} from 'lucide-react'
import { icon as lookupIcon } from '../../lib/icons'
import { useState } from 'react'

import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import CareCardMock from '../../components/site/CareCardMock'
import { Section, SectionHead } from '../../components/site/Section'
import { useCountUp } from '../../hooks/useCountUp'
import { CITIES, FAQS, PLANS, SCENARIOS, SERVICES } from '../../data/content'
import { inr } from '../../lib/format'

function Stat({
  value,
  suffix,
  label,
  prefix,
}: {
  value: number
  suffix?: string
  prefix?: string
  label: string
}) {
  const { ref, value: shown } = useCountUp(value)
  return (
    <div>
      <p className="whitespace-nowrap font-display text-[2rem] font-600 leading-none text-teal-700 sm:text-[2.4rem]">
        <span ref={ref}>
          {prefix}
          {shown.toLocaleString('en-IN')}
        </span>
        <span className="text-[.62em]">{suffix}</span>
      </p>
      <p className="mt-2 text-[.86rem] font-medium leading-snug text-ink-soft">
        {label}
      </p>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(1100px 520px at 78% -8%, rgba(232,133,58,.16), transparent 62%),' +
            'radial-gradient(900px 480px at 8% 12%, rgba(30,128,121,.13), transparent 60%)',
        }}
      />

      <div className="container-x relative grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
        <div>
          <div data-reveal>
            <Badge tone="marigold" className="px-3.5 py-1.5">
              <Sparkles size={13} /> Now live in Bengaluru, Chennai &
              7 more cities
            </Badge>
          </div>

          <h1
            data-reveal
            data-reveal-delay="60"
            className="mt-6 text-[2.6rem] leading-[1.06] sm:text-[3.4rem] lg:text-[3.9rem]"
          >
            Your parents are in India.
            <br />
            <span className="text-teal-700">You are not.</span>
          </h1>

          <p
            data-reveal
            data-reveal-delay="120"
            className="mt-6 max-w-xl text-[1.12rem] leading-relaxed text-ink-soft"
          >
            ElderAssist puts a police-verified, trained Care Partner within
            twenty minutes of your parents' door — for the hospital visit, the
            medicine run, the pension paperwork, the 2 a.m. emergency. You watch
            it happen from wherever you are.
          </p>

          <div
            data-reveal
            data-reveal-delay="180"
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button to="/register" size="lg">
              Set up care in 5 minutes <ArrowRight size={18} />
            </Button>
            <Button to="/how-it-works" variant="outline" size="lg">
              See how it works
            </Button>
          </div>

          <p
            data-reveal
            data-reveal-delay="220"
            className="mt-4 text-sm text-ink-muted"
          >
            No subscription needed to start · Cancel any time · Pay from any
            country
          </p>

          <div
            data-reveal
            data-reveal-delay="280"
            className="mt-12 grid grid-cols-2 gap-8 border-t border-sand pt-8 sm:grid-cols-4"
          >
            <Stat value={12} suffix=" min" label="Median emergency dispatch" />
            <Stat value={5} suffix=" checks" label="Before a partner is approved" />
            <Stat value={9} label="Cities live, 11 more in build" />
            <Stat value={8} label="Languages on the care desk" />
          </div>
        </div>

        <div data-reveal data-reveal-delay="140" className="lg:pl-6">
          <CareCardMock />
        </div>
      </div>

      {/* trust strip */}
      <div className="border-y border-sand bg-white/70">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-5">
          {[
            [ShieldCheck, 'Police-verified partners'],
            [FileCheck2, 'Photo evidence on every visit'],
            [Siren, '24/7 emergency dispatch'],
            [Languages, '8 Indian languages'],
            [BadgeCheck, '₹5L liability cover'],
          ].map(([Icon, label]) => {
            const Component = Icon as typeof ShieldCheck
            return (
              <span
                key={label as string}
                className="inline-flex items-center gap-2 text-[.86rem] font-semibold text-ink-soft"
              >
                <Component size={16} className="text-teal-600" />
                {label as string}
              </span>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Problem() {
  const rows = [
    {
      title: 'The neighbour who "doesn\'t mind"',
      body: 'Until the third time you call. Informal help is unreliable, unrepeatable, and costs you a relationship every time you draw on it.',
    },
    {
      title: '"I am fine, beta"',
      body: 'The two words that end every phone call and tell you nothing. You find out about the fall a week later, from your aunt.',
    },
    {
      title: 'Money sent, nothing seen',
      body: 'You transfer ₹20,000 a month and have no idea whether the medicines were bought, the bill was paid, or the plumber ever came.',
    },
  ]

  return (
    <Section tone="white">
      <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr]">
        <SectionHead
          eyebrow="Why we exist"
          title={
            <>
              Distance is not the problem.
              <br />
              <span className="text-ink-muted">Not knowing is.</span>
            </>
          }
          body="Migration has separated a generation of Indian parents from their children by three time zones and a twenty-hour flight. The everyday needs did not disappear with the distance — they simply stopped being visible to the people who care most."
        />

        <div className="space-y-4">
          {rows.map((row, index) => (
            <div
              key={row.title}
              data-reveal
              data-reveal-delay={String(index * 90)}
              className="flex gap-5 rounded-[18px] border border-sand bg-cream p-6"
            >
              <span className="font-display text-[1.6rem] font-600 leading-none text-marigold-300">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-[1.2rem]">{row.title}</h3>
                <p className="mt-2 text-[.96rem] leading-relaxed text-ink-soft">
                  {row.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: 'Create your parent\'s profile',
      body: 'Address, blood group, conditions, current medication, preferred hospital, emergency contacts. Five minutes, once.',
    },
    {
      icon: CalendarPlus,
      title: 'Request what you need',
      body: 'Pick a service, set the time, add a note. Or set it to repeat — the monthly ration, the quarterly check-up.',
    },
    {
      icon: BadgeCheck,
      title: 'A verified partner is matched',
      body: 'Nearest available partner with the right training. You see their photo, ID, rating and history before they are confirmed.',
    },
    {
      icon: Eye,
      title: 'Watch it happen',
      body: 'Live location, in-app chat, photographs, receipts and a written note at the end. Then it is billed — not before.',
    },
  ]

  return (
    <Section tone="deep">
      <SectionHead
        eyebrow="How it works"
        title="Four steps. Then it just runs."
        body="Designed so that you do the setting up and your parent does nothing more than open the door."
        align="center"
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            data-reveal
            data-reveal-delay={String(index * 100)}
            className="relative"
          >
            {index < steps.length - 1 && (
              <span
                aria-hidden
                className="absolute right-[-14px] top-12 hidden h-px w-7 bg-sand lg:block"
              />
            )}
            <Card className="h-full p-7" hover>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-700 text-cream">
                <step.icon size={22} />
              </span>
              <p className="mt-5 text-[.72rem] font-bold uppercase tracking-[.16em] text-marigold-400">
                Step {index + 1}
              </p>
              <h3 className="mt-1.5 text-[1.22rem]">{step.title}</h3>
              <p className="mt-2.5 text-[.94rem] leading-relaxed text-ink-soft">
                {step.body}
              </p>
            </Card>
          </div>
        ))}
      </div>
    </Section>
  )
}

function ServicesGrid() {
  const shown = SERVICES.slice(0, 8)
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead
          eyebrow="What we do"
          title="Everything you would do yourself, if you were there"
          body="Twelve service categories, each with a defined scope, a price floor and an evidence requirement. No vague 'help around the house'."
        />
        <Link
          to="/services"
          className="group inline-flex shrink-0 items-center gap-2 pb-2 font-semibold text-teal-700"
        >
          All 12 services
          <ArrowRight
            size={17}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((service) => {
          const Icon = lookupIcon(service.icon)
          return (
            <Card
              key={service.slug}
              hover
              className="group relative flex h-full flex-col p-6"
            >
              {service.popular && (
                <span className="absolute right-5 top-5 rounded-full bg-marigold-100 px-2.5 py-1 text-[.65rem] font-bold uppercase tracking-wider text-marigold-600">
                  Popular
                </span>
              )}
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-700 group-hover:text-cream">
                <Icon size={21} />
              </span>
              <h3 className="mt-4 text-[1.12rem] leading-snug">
                {service.name}
              </h3>
              <p className="mt-2 flex-1 text-[.9rem] leading-relaxed text-ink-soft">
                {service.blurb}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-sand pt-4 text-[.82rem]">
                <span className="font-bold text-teal-700">
                  {service.from === 0 ? 'Included free' : `from ${inr(service.from)}`}
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <Clock size={13} /> {service.duration}
                </span>
              </div>
            </Card>
          )
        })}
      </div>
    </Section>
  )
}

function Trust() {
  return (
    <Section tone="teal">
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <SectionHead
            light
            eyebrow="Safety is the product"
            title="You are letting a stranger into your parents' home. We take that seriously."
            body="Every Care Partner clears five independent checks before their first booking, and stays under review for as long as they work with us. Nothing else we build matters if this part is weak."
          />
          <Button to="/trust" variant="accent" className="mt-8">
            Read our safety standard <ArrowRight size={17} />
          </Button>
        </div>

        <div data-reveal className="space-y-3">
          {[
            ['Aadhaar & PAN verified', 'Government records, licensed KYC provider'],
            ['Police verification on file', 'Filed with the local commissionerate'],
            ['Address & two references checked', 'In person, by our team'],
            ['12-hour eldercare training', 'Dignity, mobility, dementia, emergency triage'],
            ['₹5 lakh liability cover', 'Plus monthly performance review'],
          ].map(([title, body], index) => (
            <div
              key={title}
              data-reveal
              data-reveal-delay={String(index * 80)}
              className="flex items-start gap-4 rounded-2xl border border-cream/15 bg-cream/[.06] p-5 backdrop-blur-sm"
            >
              <BadgeCheck
                size={22}
                className="mt-0.5 shrink-0 text-marigold-300"
              />
              <div>
                <p className="font-display text-[1.08rem] font-600 text-cream">
                  {title}
                </p>
                <p className="mt-0.5 text-[.88rem] text-cream/65">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Scenarios() {
  return (
    <Section tone="white">
      <SectionHead
        eyebrow="The situations we are built for"
        title="Four ordinary days that go wrong"
        body="These are the moments families describe when they explain why they came looking. They are the specification for the product."
        align="center"
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {SCENARIOS.map((item, index) => (
          <Card
            key={item.tag}
            hover
            className="p-8"
            {...({ 'data-reveal': '', 'data-reveal-delay': String(index * 90) } as Record<string, string>)}
          >
            <span className="eyebrow text-marigold-500">{item.tag}</span>
            <h3 className="mt-3 text-[1.35rem] leading-snug">{item.title}</h3>
            <p className="mt-3 text-[.98rem] leading-relaxed text-ink-soft">
              {item.body}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  )
}

function PlansPreview() {
  return (
    <Section tone="deep">
      <SectionHead
        eyebrow="Plans"
        title="Start free. Move to a plan when the rhythm settles."
        body="Most families begin with a single visit and are on Care Essential within six weeks. There is no lock-in either way."
        align="center"
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-4">
        {PLANS.map((plan, index) => (
          <Card
            key={plan.id}
            className={`relative flex flex-col p-7 ${
              plan.highlight
                ? 'border-teal-600 ring-2 ring-teal-600/25 lg:-mt-4 lg:mb-4'
                : ''
            }`}
            {...({ 'data-reveal': '', 'data-reveal-delay': String(index * 80) } as Record<string, string>)}
          >
            {plan.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal-700 px-3.5 py-1 text-[.68rem] font-bold uppercase tracking-wider text-cream">
                Most chosen
              </span>
            )}
            <h3 className="text-[1.3rem]">{plan.name}</h3>
            <p className="mt-1.5 min-h-[3rem] text-[.88rem] leading-snug text-ink-soft">
              {plan.tagline}
            </p>
            <p className="mt-4 font-display text-[2.3rem] font-600 leading-none text-teal-700">
              {plan.inr === 0 ? 'Free' : inr(plan.inr)}
            </p>
            <p className="mt-1.5 text-[.8rem] text-ink-muted">
              {plan.cadence}
              {plan.usd > 0 && ` · ≈ $${plan.usd}`}
            </p>
            <ul className="mt-6 flex-1 space-y-2.5">
              {plan.features.slice(0, 5).map((feature) => (
                <li key={feature} className="flex gap-2.5 text-[.88rem] leading-snug text-ink-soft">
                  <Check size={15} className="mt-1 shrink-0 text-teal-500" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              to="/register"
              variant={plan.highlight ? 'primary' : 'outline'}
              size="sm"
              full
              className="mt-7"
            >
              {plan.cta}
            </Button>
          </Card>
        ))}
      </div>

      <p data-reveal className="mt-8 text-center text-[.9rem] text-ink-muted">
        All plans priced per parent, per month. GST additional where applicable.{' '}
        <Link to="/pricing" className="font-semibold text-teal-700 underline underline-offset-4">
          Full comparison
        </Link>
      </p>
    </Section>
  )
}

function Coverage() {
  return (
    <Section>
      <div className="grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
        <SectionHead
          eyebrow="Coverage"
          title="Nine cities deep, not thirty cities thin"
          body="A Care Partner twenty minutes away is worth more than a listing in twenty more cities. We saturate pin codes before we open a map pin."
        />

        <div data-reveal className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {CITIES.map((city) => (
            <div
              key={city.name}
              className={`rounded-xl border px-4 py-3 ${
                city.status === 'live'
                  ? 'border-teal-200 bg-teal-50'
                  : 'border-sand bg-white'
              }`}
            >
              <p className="flex items-center gap-1.5 font-semibold text-ink">
                <MapPin
                  size={13}
                  className={`shrink-0 ${
                    city.status === 'live' ? 'text-teal-600' : 'text-ink-muted'
                  }`}
                />
                <span className="min-w-0 truncate text-[.95rem]">
                  {city.name}
                </span>
              </p>
              <p className="mt-0.5 text-[.75rem] text-ink-muted">
                {city.status === 'live' ? 'Live now' : 'Opening soon'} ·{' '}
                {city.state}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <Section tone="white">
      <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <SectionHead
          eyebrow="Questions"
          title="The things families ask before they trust us"
        />

        <div data-reveal className="divide-y divide-sand border-y border-sand">
          {FAQS.map((item, index) => (
            <div key={item.q}>
              <button
                onClick={() => setOpen(open === index ? null : index)}
                aria-expanded={open === index}
                className="flex w-full items-start justify-between gap-6 py-5 text-left"
              >
                <span className="font-display text-[1.12rem] font-600 leading-snug text-ink">
                  {item.q}
                </span>
                <ChevronDown
                  size={20}
                  className={`mt-1 shrink-0 text-teal-600 transition-transform duration-300 ${
                    open === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className="grid transition-all duration-300"
                style={{
                  gridTemplateRows: open === index ? '1fr' : '0fr',
                }}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 pr-10 text-[.97rem] leading-relaxed text-ink-soft">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-teal-900 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(700px 400px at 50% 0%, rgba(232,133,58,.22), transparent 65%)',
        }}
      />
      <div className="container-x relative text-center">
        <h2 data-reveal className="mx-auto max-w-3xl text-[2.2rem] leading-tight text-cream sm:text-[3rem]">
          The next time something happens, someone will already be there.
        </h2>
        <p
          data-reveal
          data-reveal-delay="80"
          className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-cream/70"
        >
          Set up your parents' profile tonight. Book the first visit when you
          need it — or right now, for a cup of tea and a conversation.
        </p>
        <div
          data-reveal
          data-reveal-delay="140"
          className="mt-10 flex flex-col justify-center gap-3 sm:flex-row"
        >
          <Button to="/register" variant="accent" size="lg">
            Create a free account <ArrowRight size={18} />
          </Button>
          <Button
            href="tel:1800000000"
            size="lg"
            className="border border-cream/25 bg-transparent text-cream hover:bg-cream/10"
          >
            Talk to the care desk
          </Button>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <ServicesGrid />
      <Trust />
      <Scenarios />
      <PlansPreview />
      <Coverage />
      <Faq />
      <FinalCta />
    </>
  )
}
