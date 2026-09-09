import { ArrowRight, Check, HandCoins, Info, X } from 'lucide-react'
import PageHero from '../../components/site/PageHero'
import { Section, SectionHead } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { PRICING_NOTES, TASKS } from '../../data/content'
import { inr } from '../../lib/format'

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="What it costs"
        title="There is no price list, because you write the price"
        body="ElderAssist does not sell services. It connects you with someone local who is willing to do a job for the amount you have offered. That makes the pricing simple to explain and honest to read."
      >
        <Button to="/register" size="lg">
          Create a free account <ArrowRight size={18} />
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_NOTES.map((note, index) => (
            <Card
              key={note.title}
              hover
              className="p-7"
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 80),
              } as Record<string, string>)}
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-600">
                <HandCoins size={21} />
              </span>
              <h2 className="mt-5 text-[1.2rem] leading-snug">{note.title}</h2>
              <p className="mt-2.5 text-[.94rem] leading-relaxed text-ink-soft">
                {note.body}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="Free and not free"
          title="What you are never charged for"
          align="center"
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          <Card className="p-8" {...({ 'data-reveal': '' } as Record<string, string>)}>
            <h3 className="text-[1.3rem] text-teal-700">Always free</h3>
            <ul className="mt-5 space-y-3">
              {[
                'Creating an account, as a family member or a helper',
                'Adding and maintaining elder profiles',
                'Posting a task, and cancelling one nobody has accepted',
                'Browsing open tasks and accepting them',
                'Raising an emergency alert',
                'Notifications, task history and your completed-task record',
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[.95rem] leading-relaxed text-ink-soft"
                >
                  <Check size={16} className="mt-1 shrink-0 text-teal-600" />
                  {item}
                </li>
              ))}
            </ul>
          </Card>

          <Card
            className="p-8"
            {...({ 'data-reveal': '', 'data-reveal-delay': '90' } as Record<string, string>)}
          >
            <h3 className="text-[1.3rem] text-marigold-600">You do pay for</h3>
            <ul className="mt-5 space-y-3">
              {[
                'The amount you agreed with the helper, once the task is done',
                'Materials and purchases, at cost, on a photographed bill',
                'Nothing else — there is no subscription and no joining fee',
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[.95rem] leading-relaxed text-ink-soft"
                >
                  <X size={16} className="mt-1 shrink-0 text-marigold-500" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex gap-2.5 rounded-xl bg-cream-deep p-4 text-[.88rem] leading-relaxed text-ink-soft">
              <Info size={16} className="mt-0.5 shrink-0 text-teal-600" />
              ElderAssist intends to take a small commission on completed tasks
              to sustain the platform. In the current version the amount is
              settled directly with the helper and the platform takes nothing —
              we would rather say that plainly than show a fee we do not charge.
            </p>
          </Card>
        </div>
      </Section>

      <Section tone="deep">
        <SectionHead
          eyebrow="For orientation only"
          title="What families typically post"
          body="These are observed ranges, not rates. They exist so you have a starting point when the box asks you for a number — nothing stops you offering more for something urgent or awkward."
        />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TASKS.filter((task) => task.low > 0).map((task) => (
            <div
              key={task.slug}
              data-reveal
              className="flex items-center justify-between gap-4 rounded-xl border border-sand bg-white px-5 py-4"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-ink">{task.name}</p>
                <p className="text-[.8rem] text-ink-muted">{task.duration}</p>
              </div>
              <p className="shrink-0 font-display text-[1.05rem] font-600 text-teal-700">
                {inr(task.low)}–{inr(task.high)}
              </p>
            </div>
          ))}
        </div>
        <p data-reveal className="mt-8 max-w-3xl text-[.9rem] leading-relaxed text-ink-muted">
          A task that sits unaccepted usually means the amount is below what
          local helpers will take for that job. You can edit it and repost, and
          the app will tell you when a task has been open for a long time.
        </p>
      </Section>
    </>
  )
}
