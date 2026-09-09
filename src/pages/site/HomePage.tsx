import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Check,
  ChevronDown,
  Clock,
  HandCoins,
  MapPin,
  Search,
  Sparkles,
  UserPlus,
  Wrench,
} from 'lucide-react'

import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import CareCardMock from '../../components/site/CareCardMock'
import { Section, SectionHead } from '../../components/site/Section'
import { useCountUp } from '../../hooks/useCountUp'
import { icon as lookupIcon } from '../../lib/icons'
import {
  CITIES,
  COMPETITORS,
  FAQS,
  HELPER_TYPES,
  PRICING_NOTES,
  SCENARIOS,
  TASKS,
  TASK_GROUPS,
} from '../../data/content'
import { inr } from '../../lib/format'

function Stat({
  value,
  suffix,
  prefix,
  label,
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
              <Sparkles size={13} /> A local task board for elderly parents
            </Badge>
          </div>

          <h1
            data-reveal
            data-reveal-delay="60"
            className="mt-6 text-[2.5rem] leading-[1.07] sm:text-[3.3rem] lg:text-[3.7rem]"
          >
            Post the job.
            <br />
            <span className="text-teal-700">Someone nearby does it.</span>
          </h1>

          <p
            data-reveal
            data-reveal-delay="120"
            className="mt-6 max-w-xl text-[1.12rem] leading-relaxed text-ink-soft"
          >
            You moved for work. Your parents did not. When the tap leaks, the
            medicines run out, or somebody has to sit with them at the hospital,
            you post it here with what you are willing to pay — and a verified
            local student, job-seeker or tradesperson picks it up.
          </p>

          <div
            data-reveal
            data-reveal-delay="180"
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button to="/register" size="lg">
              Post your first task <ArrowRight size={18} />
            </Button>
            <Button to="/helpers" variant="outline" size="lg">
              I want to earn nearby
            </Button>
          </div>

          <p
            data-reveal
            data-reveal-delay="220"
            className="mt-4 text-sm text-ink-muted"
          >
            Free to join, both sides · No subscription · You set the price
          </p>

          <div
            data-reveal
            data-reveal-delay="280"
            className="mt-12 grid grid-cols-2 gap-8 border-t border-sand pt-8 sm:grid-cols-4"
          >
            <Stat value={14} label="Kinds of task" />
            <Stat value={0} prefix="₹" label="To join, either side" />
            <Stat value={1} label="Helper per task" />
            <Stat value={3} label="Task states, tracked" />
          </div>
        </div>

        <div data-reveal data-reveal-delay="140" className="lg:pl-6">
          <CareCardMock />
        </div>
      </div>

      <div className="border-y border-sand bg-white/70">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-5">
          {[
            [BadgeCheck, 'ID-verified helpers'],
            [HandCoins, 'You name the budget'],
            [Bell, 'Live updates, no refresh'],
            [Wrench, 'Repairs, errands & company'],
            [MapPin, 'People from the same locality'],
          ].map(([Icon, label]) => {
            const Component = Icon as typeof BadgeCheck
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

function TwoSides() {
  return (
    <Section tone="white">
      <SectionHead
        eyebrow="Why this works"
        title="Two problems in the same neighbourhood, and nothing connecting them"
        body="This is not a care company that hires staff. Errands like these come up a few times a month, in hundreds of different towns — employing people to wait for them would cost more than anyone would pay. What already exists locally is the demand on one side and the spare time on the other."
        align="center"
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <Card className="p-8" hover {...({ 'data-reveal': '' } as Record<string, string>)}>
          <Badge tone="teal">The family</Badge>
          <h3 className="mt-4 text-[1.45rem] leading-snug">
            Small jobs, far away, that nobody can do for you
          </h3>
          <ul className="mt-5 space-y-3">
            {[
              'The neighbour has already helped three times this month',
              'No delivery app collects a paper from a government office',
              'You send money and never see whether the work happened',
              'You cannot take a day off and fly home for a leaking tap',
            ].map((item) => (
              <li
                key={item}
                className="flex gap-3 text-[.96rem] leading-relaxed text-ink-soft"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                {item}
              </li>
            ))}
          </ul>
        </Card>

        <div
          data-reveal
          className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-marigold-400 font-display text-xl font-600 text-teal-900 lg:h-16 lg:w-16"
          aria-hidden
        >
          ⇄
        </div>

        <Card
          className="p-8"
          hover
          {...({ 'data-reveal': '', 'data-reveal-delay': '90' } as Record<string, string>)}
        >
          <Badge tone="marigold">The local helper</Badge>
          <h3 className="mt-4 text-[1.45rem] leading-snug">
            Spare hours, close to home, that nobody will pay for
          </h3>
          <ul className="mt-5 space-y-3">
            {[
              'Youth unemployment is 9.9% nationally, 13.6% in urban areas',
              'Short, flexible work barely exists in the Indian labour market',
              'A plumber pays a middleman just to hear about a local job',
              'Informal work leaves you with no record you can show anyone',
            ].map((item) => (
              <li
                key={item}
                className="flex gap-3 text-[.96rem] leading-relaxed text-ink-soft"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold-400" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <p
        data-reveal
        className="mx-auto mt-10 max-w-2xl text-center font-display text-[1.35rem] leading-snug text-ink"
      >
        ElderAssist is the missing middle: a place where the person who needs
        the job done and the person who wants to do it can actually find each
        other.
      </p>
    </Section>
  )
}

function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: 'Add your parent once',
      body: 'Address, age, blood group, conditions, emergency contact, preferred hospital. Five minutes, and every future task carries it.',
    },
    {
      icon: HandCoins,
      title: 'Post the task with a budget',
      body: 'What needs doing, where, and what you will pay for it. Add a photo of the broken thing or the prescription.',
    },
    {
      icon: Search,
      title: 'A local helper accepts',
      body: 'Helpers nearby see it the moment you post. You see their ID status, skills, completed tasks and rating before it is confirmed.',
    },
    {
      icon: Bell,
      title: 'You watch it close',
      body: 'Open, accepted, completed — with a notification at each change, without refreshing anything. Then you rate the helper.',
    },
  ]

  return (
    <Section tone="deep">
      <SectionHead
        eyebrow="How it works"
        title="Four steps, from your phone in another country"
        body="Designed so that you do the arranging and your parent only has to open the door."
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

function TaskCatalogue() {
  const [group, setGroup] =
    useState<keyof typeof TASK_GROUPS | 'all'>('all')

  const shown =
    group === 'all' ? TASKS : TASKS.filter((task) => task.group === group)

  return (
    <Section>
      <SectionHead
        eyebrow="What you can post"
        title="The jobs that fall between every app you already have"
        body="Fourteen kinds of task, grouped by the three situations families describe. Every one is something a local person can finish in a few hours."
      />

      <div data-reveal className="mt-9 flex flex-wrap gap-2">
        <button
          onClick={() => setGroup('all')}
          className={`rounded-full border px-4 py-2 text-[.86rem] font-semibold transition-colors ${
            group === 'all'
              ? 'border-teal-700 bg-teal-700 text-cream'
              : 'border-sand bg-white text-ink-soft hover:border-teal-300'
          }`}
        >
          Everything
        </button>
        {(
          Object.keys(TASK_GROUPS) as Array<keyof typeof TASK_GROUPS>
        ).map((key) => (
          <button
            key={key}
            onClick={() => setGroup(key)}
            className={`rounded-full border px-4 py-2 text-[.86rem] font-semibold transition-colors ${
              group === key
                ? 'border-teal-700 bg-teal-700 text-cream'
                : 'border-sand bg-white text-ink-soft hover:border-teal-300'
            }`}
          >
            {TASK_GROUPS[key].label}
          </button>
        ))}
      </div>

      {group !== 'all' && (
        <p className="mt-4 max-w-2xl text-[.95rem] italic text-ink-muted">
          {TASK_GROUPS[group].line}
        </p>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((task) => {
          const Icon = lookupIcon(task.icon)
          return (
            <Card
              key={task.slug}
              hover
              className="group relative flex h-full flex-col p-6"
            >
              {task.popular && (
                <span className="absolute right-5 top-5 rounded-full bg-marigold-100 px-2.5 py-1 text-[.65rem] font-bold uppercase tracking-wider text-marigold-600">
                  Common
                </span>
              )}
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-700 group-hover:text-cream">
                <Icon size={21} />
              </span>
              <h3 className="mt-4 text-[1.12rem] leading-snug">{task.name}</h3>
              <p className="mt-2 flex-1 text-[.9rem] leading-relaxed text-ink-soft">
                {task.blurb}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-sand pt-4 text-[.82rem]">
                <span className="font-bold text-teal-700">
                  {task.low === 0
                    ? 'No charge'
                    : `${inr(task.low)}–${inr(task.high)}`}
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <Clock size={13} /> {task.duration}
                </span>
              </div>
            </Card>
          )
        })}
      </div>

      <p data-reveal className="mt-8 text-[.9rem] text-ink-muted">
        Ranges show what families typically post, not a price we set. You decide
        the amount, and for repairs it is agreed with the helper once they have
        seen the job.
      </p>
    </Section>
  )
}

function ForHelpers() {
  return (
    <Section tone="teal">
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <SectionHead
            light
            eyebrow="The other side"
            title="If you live nearby and want the work, this is for you"
            body="Not a job, not a shift, not an interview. A list of real tasks near your home that you can take when it suits you and get paid for when you finish."
          />
          <Button to="/helpers" variant="accent" className="mt-8">
            See how helpers earn <ArrowRight size={17} />
          </Button>
        </div>

        <div data-reveal className="space-y-3">
          {HELPER_TYPES.map((type, index) => {
            const Icon = lookupIcon(type.icon)
            return (
              <div
                key={type.title}
                data-reveal
                data-reveal-delay={String(index * 80)}
                className="flex items-start gap-4 rounded-2xl border border-cream/15 bg-cream/[.06] p-6 backdrop-blur-sm"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-marigold-400/20 text-marigold-300">
                  <Icon size={20} />
                </span>
                <div>
                  <p className="font-display text-[1.2rem] font-600 text-cream">
                    {type.title}
                  </p>
                  <p className="mt-1.5 text-[.92rem] leading-relaxed text-cream/70">
                    {type.body}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

function Gap() {
  return (
    <Section tone="white">
      <SectionHead
        eyebrow="Why nothing else covers this"
        title="Every platform does one slice. None does the errand."
        body="These companies work well for what they are built for. The problem is that an elderly parent's month does not arrive neatly sorted into their categories."
      />

      <div data-reveal className="mt-12 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-sand">
              <th className="py-4 pr-6 font-sans text-[.72rem] font-bold uppercase tracking-wider text-ink-muted">
                Platform
              </th>
              <th className="py-4 pr-6 font-sans text-[.72rem] font-bold uppercase tracking-wider text-ink-muted">
                What it does well
              </th>
              <th className="py-4 font-sans text-[.72rem] font-bold uppercase tracking-wider text-ink-muted">
                What it leaves undone
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPETITORS.map((row) => (
              <tr key={row.name} className="border-b border-sand/70 align-top">
                <td className="py-4 pr-6 font-display text-[1.02rem] font-600 text-ink">
                  {row.name}
                </td>
                <td className="py-4 pr-6 text-[.92rem] leading-relaxed text-ink-soft">
                  {row.does}
                </td>
                <td className="py-4 text-[.92rem] leading-relaxed text-ink">
                  {row.gap}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}

function Scenarios() {
  return (
    <Section tone="deep">
      <SectionHead
        eyebrow="The situations we are built for"
        title="Four ordinary weeks that go wrong"
        body="These are the moments families describe when they explain why they came looking. They are the specification for the product."
        align="center"
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {SCENARIOS.map((item, index) => (
          <Card
            key={item.tag}
            hover
            className="p-8"
            {...({
              'data-reveal': '',
              'data-reveal-delay': String(index * 90),
            } as Record<string, string>)}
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

function Money() {
  return (
    <Section>
      <div className="grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
        <SectionHead
          eyebrow="What it costs"
          title="You set the price. We do not have a rate card."
          body="A leaking tap in Coimbatore and a leaking tap in Gurugram are not the same job, and neither are the people available to fix them. So the amount is yours to name and the helper's to accept."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {PRICING_NOTES.map((note, index) => (
            <Card
              key={note.title}
              className="p-6"
              hover
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 80),
              } as Record<string, string>)}
            >
              <Check size={20} className="text-teal-600" />
              <h3 className="mt-3 text-[1.15rem] leading-snug">{note.title}</h3>
              <p className="mt-2 text-[.93rem] leading-relaxed text-ink-soft">
                {note.body}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Coverage() {
  return (
    <Section tone="white">
      <div className="grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
        <SectionHead
          eyebrow="Where we are opening"
          title="Starting where the parents actually are"
          body="Not the eight metros every platform fights over. The towns people migrated away from — which is exactly where no competitor operates and where the parents were left."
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
    <Section tone="deep">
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
                style={{ gridTemplateRows: open === index ? '1fr' : '0fr' }}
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
        <h2
          data-reveal
          className="mx-auto max-w-3xl text-[2.2rem] leading-tight text-cream sm:text-[3rem]"
        >
          The next time something breaks, you will not have to ask a favour.
        </h2>
        <p
          data-reveal
          data-reveal-delay="80"
          className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-cream/70"
        >
          Set up your parent's profile tonight. Post the first task whenever you
          need it — it costs nothing until somebody does the work.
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
            to="/helpers"
            size="lg"
            className="border border-cream/25 bg-transparent text-cream hover:bg-cream/10"
          >
            Or sign up to earn
          </Button>
        </div>
        <p
          data-reveal
          data-reveal-delay="180"
          className="mt-8 text-[.9rem] text-cream/50"
        >
          Questions first?{' '}
          <Link to="/contact" className="font-semibold text-marigold-300 underline underline-offset-4">
            Talk to us
          </Link>
        </p>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TwoSides />
      <HowItWorks />
      <TaskCatalogue />
      <ForHelpers />
      <Gap />
      <Scenarios />
      <Money />
      <Coverage />
      <Faq />
      <FinalCta />
    </>
  )
}
