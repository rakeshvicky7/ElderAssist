import { Compass, HandCoins, Scale, ShieldCheck } from 'lucide-react'
import PageHero from '../../components/site/PageHero'
import { Section, SectionHead } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'

const values = [
  {
    icon: ShieldCheck,
    title: 'Say what we are not',
    body: 'We do not run police checks, we do not employ helpers, we do not hold your money and we have no dispute team. All of that is written on the safety page rather than buried. Being precise about the limits is what makes the claims inside them believable.',
  },
  {
    icon: HandCoins,
    title: 'The helper is not the cost centre',
    body: 'A platform that solves a family’s anxiety by squeezing the person at the door has solved nothing worth solving. The amount you post is the amount they earn, and the labour half of this problem matters as much as the care half.',
  },
  {
    icon: Scale,
    title: 'Records, not reassurance',
    body: 'Every task carries who accepted it, when, and what was attached to it. Anyone can say the job went fine. A timestamped record with a photograph is a different kind of promise.',
  },
  {
    icon: Compass,
    title: 'Not a replacement for a child',
    body: 'This platform cannot be present the way a son or daughter can. It is a reliable option for the small things, so that distance stops turning every minor problem into a crisis or a favour.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Built by someone on the wrong side of the distance"
        body="ElderAssist began as a Master's software engineering project by an Indian student in Germany whose family is in India — a member of the group the product serves, rather than an outsider studying it."
      />

      <Section>
        <div className="mx-auto max-w-3xl space-y-6 text-[1.05rem] leading-relaxed text-ink-soft">
          <p data-reveal className="text-[1.25rem] leading-relaxed text-ink">
            Migration has been the defining fact of Indian middle-class life for
            thirty years. About 35 million Indians live outside the country, and
            more than a third of the population has moved to a metropolitan city.
            The parents mostly stayed where they were.
          </p>
          <p data-reveal>
            What stayed with them are the ordinary tasks a family used to absorb
            without noticing: the appliance that stopped working, the medicines
            that need collecting, the form that has to be submitted in person,
            the hospital appointment nobody should attend alone. None of these
            are difficult. All of them are impossible from another city or
            another country.
          </p>
          <p data-reveal>
            The usual answer is relatives and neighbours. It works until it does
            not, and it charges a price in obligation that most families quietly
            resent paying. The organised alternatives — Urban Company, Swiggy,
            Pharmeasy, Rapido — each solve one standardised transaction well.
            None of them will collect a document from a government office, wait
            in the house while an electrician works, or sit with your father
            through a scan.
          </p>
          <p data-reveal>
            The second half of the problem is less obvious and just as real.
            Youth unemployment in India runs at 9.9 per cent, and 13.6 per cent
            among urban youth, while short-duration and flexible work barely
            exists as a category. Students, tradespeople and people between jobs
            are looking for exactly the kind of work these families need done —
            in the same localities where they need it done.
          </p>
          <p data-reveal>
            So the problem is twofold and symmetrical: verified local demand for
            elder assistance does not meet available local labour, because
            nothing mediates between them. Building a company that employs
            caregivers would not fix it — the demand is too sporadic and too
            spread out to pay salaries against. A marketplace can, because an
            unaccepted task costs nothing to carry.
          </p>
          <blockquote
            data-reveal
            className="border-l-4 border-marigold-300 bg-cream-deep py-5 pl-7 pr-5 font-display text-[1.35rem] leading-snug text-ink"
          >
            This cannot replace a child in an elderly parent's life. It can be
            the thing children rely on when something small goes wrong, and a
            helping hand parents can call on without waiting for a phone call
            from abroad.
          </blockquote>
        </div>
      </Section>

      <Section tone="deep">
        <SectionHead
          eyebrow="How we operate"
          title="Four commitments we would rather be held to than admired for"
          align="center"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {values.map((value, index) => (
            <Card
              key={value.title}
              hover
              className="p-8"
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 80),
              } as Record<string, string>)}
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-700 text-cream">
                <value.icon size={22} />
              </span>
              <h3 className="mt-5 text-[1.25rem]">{value.title}</h3>
              <p className="mt-2.5 text-[.96rem] leading-relaxed text-ink-soft">
                {value.body}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr]">
          <SectionHead
            eyebrow="Where it came from"
            title="From a dissertation to a product"
            body="The first version was a software engineering project: requirements derived through autobiographical design, evaluated across two cycles of functional testing, with its limitations documented rather than hidden."
          />
          <div data-reveal className="space-y-4">
            {[
              [
                'Phase 1 — Conception',
                'The problem framed: families away from home, elderly parents left with household repairs, collections and hospital trips, and local students and workers who want flexible paid work. A centralised platform to connect the two.',
              ],
              [
                'Phase 2 — Development',
                'Requirements analysis, architecture, data model and a working prototype: two roles, a task lifecycle, elder profiles, row-level security and realtime task synchronisation.',
              ],
              [
                'Phase 3 — Finalisation',
                'Sixteen functional requirements verified across two test cycles, defects recorded, and the boundaries stated plainly — non-clinical only, background checks not yet integrated, payment settled outside the system.',
              ],
              [
                'Now — Product',
                'The same idea, built as something people could actually use: a public site, a two-sided marketplace, and an honest account of what is still missing.',
              ],
            ].map(([title, body], index) => (
              <div
                key={title}
                data-reveal
                data-reveal-delay={String(index * 80)}
                className="rounded-[18px] border border-sand bg-white p-6"
              >
                <p className="text-[.72rem] font-bold uppercase tracking-[.16em] text-marigold-400">
                  {title}
                </p>
                <p className="mt-2.5 text-[.96rem] leading-relaxed text-ink-soft">
                  {body}
                </p>
              </div>
            ))}
            <Button to="/investors" variant="outline" className="mt-2">
              See the business case
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
