import { ArrowRight, Clock, TriangleAlert } from 'lucide-react'
import PageHero from '../../components/site/PageHero'
import { Section, SectionHead } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { icon as lookupIcon } from '../../lib/icons'
import { TASKS, TASK_GROUPS } from '../../data/content'
import { inr } from '../../lib/format'

const ORDER = ['repairs', 'errands', 'accompany', 'urgent'] as const

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What you can post"
        title="The jobs that fall between every app you already have"
        body="Not a menu of services we sell. A list of the things families keep asking for, so you can see what a task on ElderAssist actually looks like before you write one."
      >
        <Button to="/register" size="lg">
          Post your first task <ArrowRight size={18} />
        </Button>
      </PageHero>

      {ORDER.map((key, groupIndex) => {
        const group = TASK_GROUPS[key]
        const items = TASKS.filter((task) => task.group === key)
        return (
          <Section key={key} tone={groupIndex % 2 === 0 ? 'cream' : 'white'}>
            <SectionHead
              eyebrow={`Case ${groupIndex + 1}`}
              title={group.label}
              body={group.line}
            />
            <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((task, index) => {
                const Icon = lookupIcon(task.icon)
                return (
                  <Card
                    key={task.slug}
                    hover
                    className="group flex flex-col p-7"
                    {...({
                      'data-reveal': '',
                      'data-reveal-delay': String((index % 3) * 80),
                    } as Record<string, string>)}
                  >
                    <div className="flex items-start justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-700 group-hover:text-cream">
                        <Icon size={23} />
                      </span>
                      {task.popular && <Badge tone="marigold">Common</Badge>}
                    </div>
                    <h2 className="mt-5 text-[1.25rem] leading-snug">
                      {task.name}
                    </h2>
                    <p className="mt-2.5 flex-1 text-[.95rem] leading-relaxed text-ink-soft">
                      {task.blurb}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-sand pt-4 text-[.85rem]">
                      <span className="font-bold text-teal-700">
                        {task.low === 0
                          ? 'No charge'
                          : `${inr(task.low)}–${inr(task.high)}`}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-ink-muted">
                        <Clock size={14} /> {task.duration}
                      </span>
                    </div>
                  </Card>
                )
              })}
            </div>
          </Section>
        )
      })}

      <Section tone="deep">
        <SectionHead
          eyebrow="The boundary"
          title="What you should not post here"
          body="A marketplace that is vague about its limits is a liability — for the family, for the helper, and for the elderly person in the middle. Here is exactly where ours ends."
          align="center"
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {[
            [
              'Anything clinical',
              'No injections, no dressing wounds, no giving medication, no medical opinions. A helper can collect medicines and sit with your parent at the hospital. They are not a nurse, and we do not pretend otherwise.',
            ],
            [
              'Live-in or full-time care',
              'Tasks here are bounded — a few hours, one job, one person. If your parent needs daily attendance or nursing, this is the wrong tool and you should hire properly for it.',
            ],
            [
              'Anything unsafe or unlawful',
              'Work needing a licence the helper does not hold, heavy construction without proper equipment, or anything that puts either person at risk. Helpers can decline any task without a reason and without penalty.',
            ],
            [
              'Emergency medical response',
              'The alert gets a person to the door and stops you phoning relatives from another country. For a medical emergency, call 112 first — nothing in our process should ever delay an ambulance.',
            ],
          ].map(([title, body], index) => (
            <Card
              key={title}
              className="p-6"
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 70),
              } as Record<string, string>)}
            >
              <TriangleAlert size={20} className="text-marigold-500" />
              <h3 className="mt-3 text-[1.1rem]">{title}</h3>
              <p className="mt-2 text-[.93rem] leading-relaxed text-ink-soft">
                {body}
              </p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  )
}
