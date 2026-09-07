import { ArrowRight, Clock } from 'lucide-react'
import { icon as lookupIcon } from '../../lib/icons'
import PageHero from '../../components/site/PageHero'
import { Section, SectionHead } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { SERVICES } from '../../data/content'
import { inr } from '../../lib/format'

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Twelve things that need doing, and nobody left at home to do them"
        body="Each service has a defined scope, a price floor and a mandatory evidence requirement. If the photographs, receipt and closing note are missing, the visit is not billable — that rule is what makes the rest of it trustworthy."
      >
        <Button to="/register" size="lg">
          Book your first visit <ArrowRight size={18} />
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = lookupIcon(service.icon)
            return (
              <Card
                key={service.slug}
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
                  {service.popular && <Badge tone="marigold">Popular</Badge>}
                </div>
                <h2 className="mt-5 text-[1.25rem] leading-snug">
                  {service.name}
                </h2>
                <p className="mt-2.5 flex-1 text-[.95rem] leading-relaxed text-ink-soft">
                  {service.blurb}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-sand pt-4 text-[.85rem]">
                  <span className="font-bold text-teal-700">
                    {service.from === 0
                      ? 'Included on every plan'
                      : `from ${inr(service.from)}`}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ink-muted">
                    <Clock size={14} /> {service.duration}
                  </span>
                </div>
              </Card>
            )
          })}
        </div>
      </Section>

      <Section tone="deep">
        <SectionHead
          eyebrow="What we do not do"
          title="The boundary, stated plainly"
          body="A care platform that is vague about its limits is a liability. Here is exactly where ours ends."
          align="center"
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {[
            [
              'We do not provide clinical care',
              'No injections, no wound dressing, no medication administered by a partner. Where nursing is needed we place a qualified nurse and supervise the engagement — we do not improvise it.',
            ],
            [
              'We do not give medical advice',
              'Partners record what the doctor said. They do not interpret it, and they never suggest a change to a prescription.',
            ],
            [
              'We do not replace emergency services',
              'SOS gets a trained person to the door and an ambulance called faster than a family abroad could manage. It is a bridge to 112, not a substitute for it.',
            ],
            [
              'We do not handle money without approval',
              'Purchases run through the care wallet with itemised receipts. Cash is only ever handled on a family’s explicit instruction, and it is logged.',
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
              <h3 className="text-[1.1rem]">{title}</h3>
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
