import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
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
import {
  BUSINESS_MODEL,
  COMPETITORS,
  MARKET,
  ROADMAP,
} from '../../data/content'
import { AXIS, SEQUENTIAL, TOOLTIP_STYLE } from '../../lib/chartTheme'

/* Source: Periodic Labour Force Survey 2025, Ministry of Statistics and
   Programme Implementation (reported 2026). Unemployment rate, ages
   15–29. This is the supply side of the marketplace. */
const unemployment = [
  { group: 'Urban youth', rate: 13.6 },
  { group: 'All youth (15–29)', rate: 9.9 },
]

const moat = [
  {
    title: 'The demand is sporadic, which is why nobody has served it',
    body: 'A leaking tap, a hospital trip and a pension form arrive a few times a month, in hundreds of different towns. Employing people to wait for that is uneconomic, which is exactly why Urban Company and its peers stopped at standardised jobs in large cities. A marketplace has no idle cost, so it can serve demand that is irregular by nature.',
  },
  {
    title: 'Both sides of the market already exist, in the same locality',
    body: 'We are not creating demand or recruiting a workforce into a new profession. Families are already paying relatives and neighbours in favours; students and tradespeople are already looking for local work. The only missing component is the thing that introduces them.',
  },
  {
    title: 'Liquidity is local, so it compounds town by town',
    body: 'A marketplace like this does not need national scale to work — it needs enough helpers in one pin code. That makes the first market cheap to prove and each subsequent one independently defensible, and it means a competitor cannot enter with capital alone.',
  },
  {
    title: 'The buyer and the beneficiary are different people',
    body: 'The son in Chicago pays; the father in Vijayawada receives. That breaks the playbook for single-user consumer apps and it is why our activation never depends on a 74-year-old learning software. We designed for it from the first screen.',
  },
]

export default function InvestorsPage() {
  return (
    <>
      <PageHero
        eyebrow="For investors"
        title="A local task marketplace for the parents India's migrants left behind"
        body="Two under-served groups sit in the same neighbourhood: elderly people who need small jobs done, and young people who need small jobs to do. ElderAssist is the mediating layer that does not exist. This page is the short version."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="mailto:invest@elderassist.in" size="lg">
            Request the deck <ArrowRight size={18} />
          </Button>
          <Button to="/about" variant="outline" size="lg">
            How this started
          </Button>
        </div>
      </PageHero>

      <Section>
        <SectionHead
          eyebrow="The market"
          title="Four numbers that make the case"
          body="Every figure below is published by a third party and cited. We have not invented a market; we have found one nobody has organised."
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
              <p className="font-display text-[2.4rem] font-600 leading-none text-teal-700">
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
            eyebrow="The supply side"
            title="The labour is already there, and it is idle"
            body="Most marketplaces have to buy their supply into existence. Ours is a population that is actively looking for exactly this shape of work and currently has almost no way to find it — short-duration and flexible employment remain significantly underdeveloped in the Indian labour market."
          />

          <figure data-reveal>
            <figcaption className="mb-1 font-display text-[1.15rem] font-600 text-ink">
              Youth unemployment in India
            </figcaption>
            <p className="mb-5 text-[.85rem] text-ink-muted">
              Per cent, ages 15–29 · Periodic Labour Force Survey 2025
            </p>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={unemployment}
                  layout="vertical"
                  margin={{ top: 4, right: 46, left: 0, bottom: 4 }}
                  barCategoryGap={18}
                >
                  <CartesianGrid stroke={AXIS.grid} horizontal={false} />
                  <XAxis type="number" hide domain={[0, 16]} />
                  <YAxis
                    type="category"
                    dataKey="group"
                    tick={AXIS.tick}
                    tickLine={false}
                    axisLine={false}
                    width={150}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(30,128,121,.06)' }}
                    contentStyle={TOOLTIP_STYLE}
                    formatter={(value) => [`${Number(value)}% unemployed`, '']}
                  />
                  <Bar dataKey="rate" radius={[0, 4, 4, 0]} maxBarSize={34}>
                    {unemployment.map((row) => (
                      <Cell
                        key={row.group}
                        /* Sequential single hue: darker = higher. Magnitude,
                           not identity — the axis carries the labels. */
                        fill={row.rate > 12 ? SEQUENTIAL[6] : SEQUENTIAL[4]}
                      />
                    ))}
                    <LabelList
                      dataKey="rate"
                      position="right"
                      formatter={(value) => `${Number(value)}%`}
                      style={{
                        fill: '#3D5250',
                        fontSize: 13,
                        fontWeight: 700,
                        fontFamily: 'Plus Jakarta Sans, sans-serif',
                      }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-3 text-[.76rem] leading-relaxed text-ink-muted">
              Source: Ministry of Statistics and Programme Implementation,
              Periodic Labour Force Survey 2025.
            </p>
          </figure>
        </div>
      </Section>

      <Section tone="deep">
        <SectionHead
          eyebrow="Why the incumbents did not take this"
          title="Four large companies, and a gap between all of them"
          body="This is not a market anyone overlooked. It is one that does not fit the operating model of the platforms adjacent to it."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {COMPETITORS.map((row, index) => (
            <Card
              key={row.name}
              className="p-7"
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 70),
              } as Record<string, string>)}
            >
              <h3 className="text-[1.18rem]">{row.name}</h3>
              <p className="mt-2 text-[.88rem] font-semibold text-teal-700">
                {row.does}
              </p>
              <p className="mt-2.5 text-[.94rem] leading-relaxed text-ink-soft">
                {row.gap}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Business model"
          title="A commission on work that would otherwise not happen"
          body="No employed workforce, no fleet, no inventory. The cost of carrying a task that nobody accepts is effectively zero, which is the whole reason sporadic demand can be served profitably."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <Card className="p-8" {...({ 'data-reveal': '' } as Record<string, string>)}>
            <Badge tone="teal">Revenue today</Badge>
            <h3 className="mt-4 text-[1.4rem]">None, by design</h3>
            <p className="mt-2.5 text-[.96rem] leading-relaxed text-ink-soft">
              The current version takes no commission: the amount is settled
              directly between family and helper. We are optimising for the
              first hundred completed tasks in one town, because a marketplace
              with no liquidity has nothing to monetise.
            </p>
          </Card>
          <Card
            className="border-teal-600 p-8 ring-2 ring-teal-600/20"
            {...({ 'data-reveal': '', 'data-reveal-delay': '80' } as Record<string, string>)}
          >
            <Badge tone="marigold">Revenue model being tested</Badge>
            <h3 className="mt-4 text-[1.4rem]">
              10–15% commission on completed tasks
            </h3>
            <p className="mt-2.5 text-[.96rem] leading-relaxed text-ink-soft">
              Charged only when a task closes, once payments are held on the
              platform. Frequency rather than ticket size is what makes this
              work: two to four tasks a month per active family, at ₹300–₹800
              each, from a household that is already sending money home.
            </p>
          </Card>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_MODEL.map((item, index) => (
            <Card
              key={item.label}
              className="p-6"
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 70),
              } as Record<string, string>)}
            >
              <p className="font-display text-[1.7rem] font-600 leading-none text-teal-700">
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
        <p data-reveal className="mt-6 max-w-3xl text-[.8rem] leading-relaxed text-ink-muted">
          These are the assumptions we are testing, stated as assumptions. They
          are not audited results and we will not present them as such. What
          exists today is a working two-sided product and a problem analysis; a
          pilot with real users on both sides is the immediate next step.
        </p>
      </Section>

      <Section tone="white">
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
          title="What the money is for"
          body="Not geography. Safety infrastructure first, then one town proved properly, then the towns beside it."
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

      <Section>
        <Card
          className="mx-auto max-w-3xl p-10 text-center"
          {...({ 'data-reveal': '' } as Record<string, string>)}
        >
          <h2 className="text-[2rem] leading-tight">
            We are raising a pre-seed round to prove one town end to end.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[1rem] leading-relaxed text-ink-soft">
            If you invest in Indian consumer marketplaces, the informal labour
            economy or the silver economy, we would like thirty minutes. What we
            can show you is a working two-sided product, a documented
            requirements analysis, and a very clear view of what we have not
            built yet.
          </p>
          <Button href="mailto:invest@elderassist.in" size="lg" className="mt-8">
            <Mail size={18} /> invest@elderassist.in
          </Button>
        </Card>
      </Section>
    </>
  )
}
