import {
  ArrowRight,
  CalendarPlus,
  CreditCard,
  Eye,
  FileCheck2,
  HeartPulse,
  PhoneCall,
  Radar,
  UserCheck,
  UserPlus,
} from 'lucide-react'
import PageHero from '../../components/site/PageHero'
import { Section, SectionHead } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import CareCardMock from '../../components/site/CareCardMock'

const steps = [
  {
    icon: UserPlus,
    title: 'Register in five minutes',
    body: 'You create the account, not your parent. Name, city, phone. That is the whole of it.',
    detail:
      'Registration asks whether you are a family member or a prospective Care Partner, because the two experiences of the product share almost nothing.',
  },
  {
    icon: HeartPulse,
    title: 'Build the parent profile once',
    body: 'Address, age, blood group, conditions, current medication, preferred hospital, emergency contacts in priority order.',
    detail:
      'This is the file a partner or paramedic sees in an emergency. It is encrypted, visible only to you and to whoever is actively on a visit, and revoked the moment the visit closes.',
  },
  {
    icon: CalendarPlus,
    title: 'Request a service',
    body: 'Choose the category, set date and time, add a note and a budget. Or make it recurring.',
    detail:
      'Recurring requests are how the platform stops being something you have to remember. Monthly ration, quarterly check-up, annual life certificate — set once, raised automatically.',
  },
  {
    icon: Radar,
    title: 'Matching, not broadcasting',
    body: 'The request goes to verified partners near that pin code with the right training and availability.',
    detail:
      'You see the partner’s photograph, verification status, rating and completed-visit count before confirming. Your parent may decline any partner without giving a reason, and it never counts against them.',
  },
  {
    icon: Eye,
    title: 'Watch it happen',
    body: 'Live status, in-app chat, and a timeline that updates as the visit progresses.',
    detail:
      'The partner opens the visit at the location and closes it there. Both are timestamped and geo-stamped, so the record is not a matter of anyone’s word.',
  },
  {
    icon: FileCheck2,
    title: 'Evidence, then billing',
    body: 'Photographs, itemised receipts and a written note in plain English. Then the visit is charged.',
    detail:
      'No evidence, no bill. Every month you can export a PDF care report — visits, spend, vitals recorded, concerns raised — which is also the document families use in conversations with doctors.',
  },
]

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="You do the arranging. Your parent only has to open the door."
        body="The hardest constraint in this product is that the person receiving the care is often the person least willing to learn a new app. Everything below is designed around that."
      >
        <Button to="/register" size="lg">
          Start now <ArrowRight size={18} />
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.15fr_.85fr] lg:items-start">
          <ol className="space-y-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                data-reveal-delay={String(index * 70)}
              >
                <Card className="flex gap-5 p-7" hover>
                  <div className="flex flex-col items-center">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-700 text-cream">
                      <step.icon size={22} />
                    </span>
                    {index < steps.length - 1 && (
                      <span className="mt-3 w-px flex-1 bg-sand" aria-hidden />
                    )}
                  </div>
                  <div>
                    <p className="text-[.7rem] font-bold uppercase tracking-[.16em] text-marigold-400">
                      Step {index + 1}
                    </p>
                    <h2 className="mt-1 text-[1.3rem]">{step.title}</h2>
                    <p className="mt-2 text-[.98rem] leading-relaxed text-ink">
                      {step.body}
                    </p>
                    <p className="mt-2.5 text-[.9rem] leading-relaxed text-ink-muted">
                      {step.detail}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ol>

          <div data-reveal className="lg:sticky lg:top-28">
            <CareCardMock />
          </div>
        </div>
      </Section>

      <Section tone="teal">
        <SectionHead
          light
          align="center"
          eyebrow="For the parent"
          title="What your mother or father actually experiences"
          body="No app to learn, no password to remember, no screen to squint at."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-3">
          {[
            [
              PhoneCall,
              'A phone call, in their language',
              'Every booking is confirmed by voice in Hindi, Kannada, Tamil, Telugu, Malayalam, Marathi, Bengali or English before anyone arrives.',
            ],
            [
              CreditCard,
              'A card by the landline',
              'A printed card with the Care Manager’s direct number and a large-print SOS number. That is the entire interface they need.',
            ],
            [
              UserCheck,
              'The same face, where possible',
              'On Care Complete a preferred partner is assigned, so the person at the door is someone they already know by name.',
            ],
          ].map(([Icon, title, body], index) => {
            const Component = Icon as typeof PhoneCall
            return (
              <div
                key={title as string}
                data-reveal
                data-reveal-delay={String(index * 90)}
                className="rounded-[18px] border border-cream/15 bg-cream/[.06] p-7 backdrop-blur-sm"
              >
                <Component size={24} className="text-marigold-300" />
                <h3 className="mt-4 text-[1.15rem] text-cream">
                  {title as string}
                </h3>
                <p className="mt-2 text-[.92rem] leading-relaxed text-cream/70">
                  {body as string}
                </p>
              </div>
            )
          })}
        </div>
      </Section>
    </>
  )
}
