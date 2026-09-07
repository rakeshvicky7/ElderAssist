import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ArrowRight, Mail } from 'lucide-react'
import PageHero from '../../components/site/PageHero'
import { Section, SectionHead } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { MARKET, ROADMAP, UNIT_ECONOMICS } from '../../data/content'
import { AXIS, TOOLTIP_STYLE } from '../../lib/chartTheme'

/* Source: CARE Ratings, "India's Eldercare Industry"; UNFPA India
   Ageing Report 2023. Figures are published projections, not ours. */
const ageing = [
  { year: '2021', millions: 142 },
  { year: '2026', millions: 168 },
  { year: '2031', millions: 194 },
  { year: '2036', millions: 231 },
  { year: '2041', millions: 268 },
  { year: '2046', millions: 307 },
  { year: '2051', millions: 347 },
]

const moat = [
  {
    title: 'Supply is the hard part, and it compounds',
    body: 'Anyone can build the app. Almost nobody will do five verification checks on ten thousand people, train them, insure them and keep them busy enough to stay. Each city takes roughly seven months to reach viable density — and every month of that is a month a competitor also has to spend.',
  },
  {
    title: 'The buyer and the user are different people',
    body: 'The daughter in Chicago pays; the father in Coimbatore receives. That splits the product in two and breaks every playbook written for single-user consumer apps. We designed for it from the first screen, which is why our activation does not depend on an 74-year-old learning software.',
  },
  {
    title: 'Trust converts slowly and then does not churn',
    body: 'Acquisition is expensive and referral-heavy; retention is the reward. Once a family has evidence that a stranger reliably shows up for their parent, the switching cost is not price — it is re-testing a stranger against their mother. Our churn assumption is deliberately conservative and still produces payback inside five months.',
  },
  {
    title: 'The record becomes the asset',
    body: 'Every visit deposits structured data: vitals, prescriptions, spend, and a written note. Three years of that is a longitudinal care record no hospital in India holds, and it is the foundation for the insurer and corporate-benefit channels in the eighteen-month plan.',
  },
]

export default function InvestorsPage() {
  return (
    <>
      <PageHero
        eyebrow="For investors"
        title="India is ageing faster than its families can be present for it"
        body="ElderAssist is building the accountable, verified service layer between 35 million overseas Indians and the 142 million parents they left behind. This page is the short version; the data room is one email away."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="mailto:invest@elderassist.in" size="lg">
            Request the deck <ArrowRight size={18} />
          </Button>
          <Button to="/about" variant="outline" size="lg">
            Meet the team
          </Button>
        </div>
      </PageHero>

      <Section>
        <SectionHead
          eyebrow="The market"
          title="Four numbers that make the case"
          body="Every figure below is published by a third party and cited. We have not invented a market; we have found one that nobody has organised."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {MARKET.map((item, index) => (
            <Card
              key={item.label}
              className="p-8"
              hover
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 80),
              } as Record<string, string>)}
            >
              <p className="font-display text-[2.6rem] font-600 leading-none text-teal-700">
                {item.stat}
              </p>
              <h3 className="mt-3 text-[1.15rem] leading-snug">{item.label}</h3>
              <p className="mt-2.5 text-[.94rem] leading-relaxed text-ink-soft">
                {item.detail}
              </p>
              <p className="mt-4 border-t border-sand pt-3 text-[.76rem] text-ink-muted">
                Source: {item.source}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <SectionHead
            eyebrow="The curve"
            title="This is not a trend. It is demography."
            body="India's 60+ population roughly doubles between 2021 and 2046, and by 2046 the elderly are projected to outnumber children under fifteen. Nothing about this depends on consumer taste, a funding cycle, or a change in behaviour."
          />

          <figure data-reveal>
            <figcaption className="mb-1 font-display text-[1.15rem] font-600 text-ink">
              Indians aged 60 and over
            </figcaption>
            <p className="mb-5 text-[.85rem] text-ink-muted">
              In millions, 2021–2051 · published projections
            </p>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={ageing}
                  margin={{ top: 8, right: 12, left: -14, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="ageFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1E8079" stopOpacity={0.28} />
                      <stop offset="100%" stopColor="#1E8079" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke={AXIS.grid}
                    vertical={false}
                    strokeDasharray="0"
                  />
                  <XAxis
                    dataKey="year"
                    tick={AXIS.tick}
                    tickLine={false}
                    axisLine={{ stroke: AXIS.line }}
                    dy={6}
                  />
                  <YAxis
                    tick={AXIS.tick}
                    tickLine={false}
                    axisLine={false}
                    width={52}
                    tickFormatter={(value: number) => `${value}M`}
                  />
                  <Tooltip
                    cursor={{ stroke: '#A6D8D1', strokeWidth: 1.5 }}
                    contentStyle={TOOLTIP_STYLE}
                    labelStyle={{ fontWeight: 700, color: '#0E1B1A' }}
                    formatter={(value) => [
                      `${Number(value)} million`,
                      'Aged 60+',
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="millions"
                    stroke="#0F4C4A"
                    strokeWidth={2}
                    fill="url(#ageFill)"
                    dot={{ r: 4, fill: '#0F4C4A', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6, fill: '#0F4C4A', strokeWidth: 2, stroke: '#fff' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-3 text-[.76rem] leading-relaxed text-ink-muted">
              Source: CARE Ratings, <em>India's Eldercare Industry</em>;
              UNFPA <em>India Ageing Report</em>. 2026–2046 points interpolated
              between published 2021, 2036 and 2051 milestones.
            </p>
          </figure>
        </div>
      </Section>

      <Section tone="deep">
        <SectionHead
          eyebrow="Business model"
          title="Two revenue lines, one of them recurring"
          body="Per-visit take rate acquires the family; the subscription keeps them. The strategic objective for the next four quarters is to move the mix decisively toward the second."
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <Card className="p-8" {...({ 'data-reveal': '' } as Record<string, string>)}>
            <Badge tone="teal">Line one</Badge>
            <h3 className="mt-4 text-[1.4rem]">Marketplace take rate</h3>
            <p className="mt-2.5 text-[.96rem] leading-relaxed text-ink-soft">
              32% of every per-visit booking. Low friction, high intent, and the
              channel through which almost every family arrives. It is a
              customer-acquisition mechanism that happens to be gross-margin
              positive on day one.
            </p>
          </Card>
          <Card
            className="border-teal-600 p-8 ring-2 ring-teal-600/20"
            {...({ 'data-reveal': '', 'data-reveal-delay': '80' } as Record<string, string>)}
          >
            <Badge tone="marigold">Line two — the one that matters</Badge>
            <h3 className="mt-4 text-[1.4rem]">Care subscriptions</h3>
            <p className="mt-2.5 text-[.96rem] leading-relaxed text-ink-soft">
              ₹1,499 to ₹8,999 per parent per month. Predictable revenue,
              predictable supply utilisation, and materially better retention —
              a family on a plan has a named Care Manager and a monthly report,
              which is what converts a service into a relationship.
            </p>
          </Card>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {UNIT_ECONOMICS.map((item, index) => (
            <Card
              key={item.label}
              className="p-6"
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 70),
              } as Record<string, string>)}
            >
              <p className="font-display text-[1.9rem] font-600 leading-none text-teal-700">
                {item.value}
              </p>
              <p className="mt-2.5 text-[.88rem] font-semibold leading-snug text-ink">
                {item.label}
              </p>
              <p className="mt-1.5 text-[.8rem] leading-snug text-ink-muted">
                {item.note}
              </p>
            </Card>
          ))}
        </div>
        <p data-reveal className="mt-6 text-[.8rem] text-ink-muted">
          Unit economics are the operating model we are testing in the pilot,
          stated as targets. They are not audited results, and we will not
          present them as such.
        </p>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Why this is defensible"
          title="The moat is operational, not technical"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {moat.map((item, index) => (
            <Card
              key={item.title}
              hover
              className="p-8"
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 80),
              } as Record<string, string>)}
            >
              <h3 className="text-[1.3rem] leading-snug">{item.title}</h3>
              <p className="mt-3 text-[.96rem] leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="teal">
        <SectionHead
          light
          eyebrow="Roadmap"
          title="Where the money goes"
          body="Density before geography. A thin presence in twenty cities is worth less than a saturated presence in nine."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {ROADMAP.map((phase, index) => (
            <div
              key={phase.phase}
              data-reveal
              data-reveal-delay={String(index * 90)}
              className="rounded-[20px] border border-cream/15 bg-cream/[.06] p-7 backdrop-blur-sm"
            >
              <p className="text-[.7rem] font-bold uppercase tracking-[.16em] text-marigold-300">
                {phase.phase}
              </p>
              <h3 className="mt-2 text-[1.35rem] text-cream">{phase.title}</h3>
              <ul className="mt-5 space-y-3">
                {phase.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-[.92rem] leading-relaxed text-cream/70"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold-300" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <Card
          className="mx-auto max-w-3xl p-10 text-center"
          {...({ 'data-reveal': '' } as Record<string, string>)}
        >
          <h2 className="text-[2rem] leading-tight">
            We are raising a seed round to take nine cities to density.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[1rem] leading-relaxed text-ink-soft">
            If you invest in Indian consumer services, healthcare delivery or
            the silver economy, we would like thirty minutes. The data room
            includes cohort retention, partner supply curves, city-level
            contribution, and the full financial model.
          </p>
          <Button href="mailto:invest@elderassist.in" size="lg" className="mt-8">
            <Mail size={18} /> invest@elderassist.in
          </Button>
        </Card>
      </Section>
    </>
  )
}
