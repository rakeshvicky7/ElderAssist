import {
  ArrowRight,
  Bell,
  CreditCard,
  Eye,
  FileCheck2,
  HandCoins,
  PhoneCall,
  Search,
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
    title: 'Register in a few minutes',
    body: 'You create the account, not your parent. Name, phone, city — and whether you are here as a family member or a helper.',
    detail:
      'The two roles share almost nothing. Choosing one at registration decides which dashboard, which navigation and which records you can reach for the rest of the time you use the app.',
  },
  {
    icon: FileCheck2,
    title: 'Build the elder profile once',
    body: 'Address, age, blood group, medical conditions, emergency contact, preferred hospital.',
    detail:
      'This is reference information for whoever turns up — not a medical record. A helper sees it only for the task they have accepted, and loses access when it closes.',
  },
  {
    icon: HandCoins,
    title: 'Post the task, with a budget',
    body: 'Title, category, description, the address, what you are willing to pay, and a photo if it helps.',
    detail:
      'The amount is yours to set. Be specific in the description — access to the building, who is at home, what to bring back. A vague task takes longer to get accepted than a low-paying one.',
  },
  {
    icon: Search,
    title: 'Local helpers see it immediately',
    body: 'It appears on the Available Tasks page of every helper in that area the moment you post it.',
    detail:
      'They can search, filter by category and sort by budget. You see the profile, ID verification, completed-task count and rating of whoever accepts, and your parent can decline anyone at the door.',
  },
  {
    icon: UserCheck,
    title: 'One helper, assigned and recorded',
    body: 'Accepting assigns the task to exactly one person, with their identity and the time stamped on it.',
    detail:
      'It leaves the open pool at that moment, so two people cannot turn up for the same job — and nobody can quietly hand it to someone else.',
  },
  {
    icon: Eye,
    title: 'Watch it close from wherever you are',
    body: 'Open, accepted, completed — with a notification at each change and no page refresh needed.',
    detail:
      'Photographs and bills attach to the task, so the record is not a matter of anyone’s word. When it closes you rate the helper, which is what keeps the pool honest for the next family.',
  },
]

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="You do the arranging. Your parent only has to open the door."
        body="The hardest constraint in this product is that the person receiving the help is often the person least willing to learn a new app. Everything below is designed around that."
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
              'A phone call, before anyone arrives',
              'They are told who is coming, what for, and roughly when. If they would rather not have that person in the house, they say so and the task goes back to the pool.',
            ],
            [
              CreditCard,
              'Nothing to install, nothing to pay',
              'They do not need an account. The elder profile you create is what a helper reads, and you are the one who settles the amount.',
            ],
            [
              Bell,
              'Someone they start to recognise',
              'The same helpers work the same neighbourhoods. Over a few months the person at the door stops being a stranger — which is the part families say matters most.',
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

      <Section tone="white">
        <SectionHead
          eyebrow="The other side of the same screen"
          title="And if you are the one doing the task"
          body="The helper's app is a different product built from the same data: a list of open tasks near you, the ones you have accepted, and what you have completed."
          align="center"
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <Button to="/helpers" size="lg" className="mx-auto flex w-fit">
            See how helpers earn <ArrowRight size={18} />
          </Button>
        </div>
      </Section>
    </>
  )
}
