import { Compass, Heart, Scale, ShieldCheck } from 'lucide-react'
import PageHero from '../../components/site/PageHero'
import { Section, SectionHead } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'

const values = [
  {
    icon: ShieldCheck,
    title: 'Evidence over reassurance',
    body: 'Anyone can say the visit went well. We require a photograph, a receipt and a written note, and we refuse to bill without them. Trust is a by-product of proof, not a substitute for it.',
  },
  {
    icon: Heart,
    title: 'Dignity is not an add-on',
    body: 'Our partners are trained to ask before they help, to address people by name, and to treat a home as a home. An elderly person who feels managed rather than supported is a product failure.',
  },
  {
    icon: Scale,
    title: 'Pay the people who do the work',
    body: 'Care Partners keep 68% of every booking. A platform that extracts margin from underpaid care labour is not a business we are interested in building.',
  },
  {
    icon: Compass,
    title: 'Say what we are not',
    body: 'We are not a hospital and we do not give medical advice. Being precise about our limits is what makes our claims inside them believable.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Built by someone who needed it"
        body="ElderAssist began as a research project on a problem its author was living inside: an Indian family with parents in one country and children in another, held together by phone calls that reveal nothing and favours that cannot be repaid."
      />

      <Section>
        <div className="mx-auto max-w-3xl space-y-6 text-[1.05rem] leading-relaxed text-ink-soft">
          <p data-reveal className="text-[1.25rem] leading-relaxed text-ink">
            Migration is the defining fact of the modern Indian middle class.
            Thirty-five million of us live outside the country, and many more
            have moved from a small town to a metro. The parents mostly stayed.
          </p>
          <p data-reveal>
            What stayed with them are the ordinary tasks that used to be
            absorbed silently by a joint family: the trip to the bank, the
            prescription that ran out, the electrician who needs supervising,
            the hospital appointment that requires someone to remember what the
            doctor said. None of these are hard. All of them are impossible from
            eight thousand kilometres away.
          </p>
          <p data-reveal>
            The existing answer is an informal network of relatives and
            neighbours. It works, until the day it does not, and it charges a
            price in obligation that most families quietly resent paying. The
            organised alternatives address adjacent problems — home nursing,
            senior living, tele-consultation — but each treats a standardised
            transaction as its unit of service, rather than the continuous
            coordination of care for one particular person.
          </p>
          <p data-reveal>
            ElderAssist exists to convert an unreliable informal arrangement
            into a recorded, observable and accountable one — and, in doing so,
            to direct real paid work to people living in the same locality as
            the elders they serve. Both halves of that sentence matter. A
            platform that solves the family's anxiety by underpaying the person
            at the door has not solved anything worth solving.
          </p>
          <blockquote
            data-reveal
            className="border-l-4 border-marigold-300 bg-cream-deep py-5 pl-7 pr-5 font-display text-[1.35rem] leading-snug text-ink"
          >
            The goal is not to replace a daughter. It is to make sure that when
            she cannot be there, somebody trustworthy is — and that she knows
            exactly what happened.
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
            eyebrow="Origins"
            title="From a Master's thesis to a company"
            body="The first version of this product was a software engineering dissertation — requirements derived through autobiographical design, evaluated over two cycles of functional testing, with its limitations documented rather than hidden."
          />
          <div data-reveal className="space-y-4">
            {[
              [
                '2025 — Research',
                'Problem framing, stakeholder analysis and a working prototype: two roles, a task lifecycle, row-level security, realtime propagation. Sixteen functional requirements, eleven fully met and four partially — all of it written down honestly.',
              ],
              [
                '2026 — Product',
                'Rebuilt as a commercial platform: verified supply, evidence-backed visits, care wallet, subscriptions, emergency dispatch and a care record. The academic honesty about limitations survived the transition; the prototype did not.',
              ],
              [
                'Next — Company',
                'Nine cities to density, a seed round, and the beginning of the longitudinal care record that makes the second decade of this business more interesting than the first.',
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
