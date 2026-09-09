import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Check,
  FileCheck2,
  HandCoins,
  ShieldCheck,
  Star,
  Wallet,
} from 'lucide-react'
import PageHero from '../../components/site/PageHero'
import { Section, SectionHead } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { icon as lookupIcon } from '../../lib/icons'
import { HELPER_TYPES, TASKS } from '../../data/content'
import { inr } from '../../lib/format'

const reasons = [
  {
    icon: HandCoins,
    title: 'You see the money before you commit',
    body: 'Every task shows the amount the family has offered. You take the ones worth your time and ignore the rest. No bidding, no quoting, no hoping.',
  },
  {
    icon: CalendarClock,
    title: 'No shift, no schedule, no interview',
    body: 'Open the app when you are free, take a task near you, close it when you are done. Decline anything without a reason. Nobody is tracking your hours.',
  },
  {
    icon: Wallet,
    title: 'Paid per task, not per month',
    body: 'The agreed amount is settled with you when the task is complete. Materials you buy are reimbursed at cost against the bill you photograph.',
  },
  {
    icon: FileCheck2,
    title: 'A work record you can actually show',
    body: 'Completed tasks and ratings build a verified history on your profile. Most informal work leaves you with nothing to point at; this does not.',
  },
  {
    icon: Star,
    title: 'Repeat work from the same families',
    body: 'A family that liked how you handled their father’s hospital visit will ask for you again. For tradespeople this is local business without paying anyone for the lead.',
  },
  {
    icon: ShieldCheck,
    title: 'Bounded, described tasks',
    body: 'You know what the job is, where it is, and what it pays before you accept. No open-ended “help out for the day” arrangements.',
  },
]

export default function HelpersPage() {
  const examples = TASKS.filter((task) => task.low > 0).slice(0, 8)

  return (
    <>
      <PageHero
        eyebrow="Earn nearby"
        title="Real work, a few streets away, that pays the day you finish it"
        body="Families whose parents live in your area post small jobs here — a tap to fix, medicines to collect, someone to sit with at the hospital. You pick the ones that suit you."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button to="/register" size="lg">
            Register as a helper <ArrowRight size={18} />
          </Button>
          <Button href="tel:1800000000" variant="outline" size="lg">
            Call 1800 000 000
          </Button>
        </div>
      </PageHero>

      <Section>
        <SectionHead
          eyebrow="Who this is for"
          title="Three kinds of people, one kind of opportunity"
          body="Short, local, flexible work is close to absent in the Indian labour market. That is the gap this fills — for you as much as for the family on the other side."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {HELPER_TYPES.map((type, index) => {
            const Icon = lookupIcon(type.icon)
            return (
              <Card
                key={type.title}
                hover
                className="p-8"
                {...({
                  'data-reveal': '',
                  'data-reveal-delay': String(index * 80),
                } as Record<string, string>)}
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-marigold-50 text-marigold-500">
                  <Icon size={23} />
                </span>
                <h2 className="mt-5 text-[1.3rem]">{type.title}</h2>
                <p className="mt-2.5 text-[.95rem] leading-relaxed text-ink-soft">
                  {type.body}
                </p>
              </Card>
            )
          })}
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="Why bother"
          title="What you get out of it"
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Card
              key={reason.title}
              hover
              className="p-7"
              {...({
                'data-reveal': '',
                'data-reveal-delay': String((index % 3) * 80),
              } as Record<string, string>)}
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-600">
                <reason.icon size={21} />
              </span>
              <h3 className="mt-4 text-[1.18rem] leading-snug">
                {reason.title}
              </h3>
              <p className="mt-2.5 text-[.94rem] leading-relaxed text-ink-soft">
                {reason.body}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="deep">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
          <div id="requirements">
            <SectionHead
              eyebrow="What you need"
              title="The bar is low, and it is meant to be"
              body="We are not looking for care professionals. We are looking for reliable local people who will turn up when they said they would."
            />
            <ul className="mt-8 space-y-3">
              {[
                'Aged 18 or above',
                'A government photo ID in your own name',
                'A smartphone with a camera and a data connection',
                'A bank account or UPI ID in your name',
                'Able to read and write in English or the local language',
                'Living in, or working in, an area we have opened',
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
            <p
              data-reveal
              className="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 text-[.94rem] leading-relaxed text-teal-800"
            >
              <strong className="font-semibold">
                No experience is required for errands and company.
              </strong>{' '}
              For plumbing, electrical or appliance work, list the trade you
              actually practise — families choose partly on that, and
              overstating it is the fastest way to lose the rating you build.
            </p>
          </div>

          <div id="training">
            <SectionHead
              eyebrow="Getting started"
              title="From registering to your first task"
            />
            <div className="mt-8 space-y-3">
              {[
                [
                  '01',
                  'Register and verify your ID',
                  'Name, phone, city, and a government photo ID. Choose "Helper" when you sign up — it decides which side of the app you see.',
                ],
                [
                  '02',
                  'Fill in your profile properly',
                  'Your skills, your trade if you have one, the areas you can reach and the languages you speak. This is what families read before confirming you.',
                ],
                [
                  '03',
                  'Browse open tasks',
                  'Search, filter by category, sort by budget. Every task shows the job, the area and the amount before you decide.',
                ],
                [
                  '04',
                  'Accept, do it, close it',
                  'A task is yours alone once you accept — nobody else can take it. Do the work, attach the bill and photos, mark it complete.',
                ],
                [
                  '05',
                  'Get paid and get rated',
                  'The agreed amount is settled with you, and the family rates the task. Good ratings bring repeat work from the same families.',
                ],
              ].map(([step, title, body], index) => (
                <div
                  key={step}
                  data-reveal
                  data-reveal-delay={String(index * 70)}
                  className="flex gap-4 rounded-[18px] border border-sand bg-white p-5"
                >
                  <span className="font-display text-[1.5rem] font-600 leading-none text-marigold-300">
                    {step}
                  </span>
                  <div>
                    <h3 className="text-[1.08rem]">{title}</h3>
                    <p className="mt-1.5 text-[.9rem] leading-relaxed text-ink-soft">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="teal">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <SectionHead
            light
            eyebrow="What tasks pay"
            title="You see the amount before you accept it"
            body="These are the ranges families are posting today. Errands sit at the lower end and take an hour or two; skilled repairs pay materially more, and materials are always reimbursed on top."
          />
          <div
            data-reveal
            className="rounded-[22px] border border-cream/15 bg-cream/[.07] p-7 backdrop-blur-sm"
          >
            {examples.map((task) => (
              <div
                key={task.slug}
                className="flex items-baseline justify-between gap-4 border-b border-cream/12 py-3 last:border-0"
              >
                <span className="min-w-0 text-[.92rem] text-cream/75">
                  <span className="block truncate">{task.name}</span>
                  <span className="text-[.78rem] text-cream/45">
                    {task.duration}
                  </span>
                </span>
                <span className="shrink-0 font-display text-[1.1rem] font-600 text-marigold-300">
                  {inr(task.low)}–{inr(task.high)}
                </span>
              </div>
            ))}
            <p className="mt-4 text-[.8rem] leading-relaxed text-cream/50">
              Amounts are set by the family posting the task, not by
              ElderAssist. What you actually earn depends on which tasks you
              take and how many you complete.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <Card
          className="mx-auto max-w-3xl p-10 text-center"
          {...({ 'data-reveal': '' } as Record<string, string>)}
        >
          <BadgeCheck size={30} className="mx-auto text-teal-600" />
          <h2 className="mt-5 text-[2rem] leading-tight">
            Someone two streets away needs this done today.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[1rem] leading-relaxed text-ink-soft">
            Registering takes a few minutes and costs nothing. You are not
            committing to anything — you will simply be able to see the tasks
            near you.
          </p>
          <Button to="/register" size="lg" className="mt-8">
            Register as a helper <ArrowRight size={18} />
          </Button>
        </Card>
      </Section>
    </>
  )
}
