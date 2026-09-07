import { useState } from 'react'
import { Check, Minus } from 'lucide-react'
import PageHero from '../../components/site/PageHero'
import { Section, SectionHead } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { PLANS, SERVICES } from '../../data/content'
import { inr } from '../../lib/format'

const matrix: Array<[string, (boolean | string)[]]> = [
  ['Per-visit booking', [true, true, true, true]],
  ['Police-verified partner', [true, true, true, true]],
  ['Photo & receipt evidence', [true, true, true, true]],
  ['Emergency SOS dispatch', [true, true, true, true]],
  ['Included visits per month', ['—', '4', '12', 'Unlimited']],
  ['Wellness call', ['—', 'Weekly', 'Weekly', 'Daily']],
  ['Medicine refill tracking', [false, true, true, true]],
  ['Priority dispatch', [false, true, true, true]],
  ['Dedicated Care Manager', [false, false, true, true]],
  ['Preferred partner assignment', [false, false, true, true]],
  ['Hospital escort with debrief', ['Per visit', 'Per visit', true, true]],
  ['Monthly PDF care report', [false, false, true, true]],
  ['Ambulance coordination', [false, false, true, true]],
  ['Quarterly health screening', [false, false, false, true]],
  ['Nursing & attendant placement', [false, false, false, true]],
  ['Legal / property errands', [false, false, false, true]],
]

function Cell({ value }: { value: boolean | string }) {
  if (value === true)
    return <Check size={18} className="mx-auto text-teal-600" />
  if (value === false)
    return <Minus size={16} className="mx-auto text-sand" />
  return (
    <span className="text-[.86rem] font-semibold text-ink-soft">{value}</span>
  )
}

export default function PricingPage() {
  const [currency, setCurrency] = useState<'inr' | 'usd'>('inr')

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Priced against what you are already spending, badly"
        body="Most families sending money home are already paying for this care — in ad-hoc transfers, in favours owed to relatives, and in the cost of an emergency flight that better information would have avoided."
      >
        <div className="inline-flex rounded-full border border-sand bg-white p-1">
          {(['inr', 'usd'] as const).map((code) => (
            <button
              key={code}
              onClick={() => setCurrency(code)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                currency === code
                  ? 'bg-teal-700 text-cream'
                  : 'text-ink-soft hover:text-teal-700'
              }`}
            >
              {code === 'inr' ? '₹ INR' : '$ USD'}
            </button>
          ))}
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-5 lg:grid-cols-4">
          {PLANS.map((plan, index) => (
            <Card
              key={plan.id}
              className={`relative flex flex-col p-7 ${
                plan.highlight ? 'border-teal-600 ring-2 ring-teal-600/25' : ''
              }`}
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 80),
              } as Record<string, string>)}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-teal-700 px-3.5 py-1 text-[.68rem] font-bold uppercase tracking-wider text-cream">
                  Most chosen
                </span>
              )}
              <h2 className="text-[1.35rem]">{plan.name}</h2>
              <p className="mt-1.5 min-h-[3rem] text-[.88rem] leading-snug text-ink-soft">
                {plan.tagline}
              </p>
              <p className="mt-4 font-display text-[2.4rem] font-600 leading-none text-teal-700">
                {plan.inr === 0
                  ? 'Free'
                  : currency === 'inr'
                    ? inr(plan.inr)
                    : `$${plan.usd}`}
              </p>
              <p className="mt-1.5 text-[.8rem] text-ink-muted">
                {plan.cadence}
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2.5 text-[.88rem] leading-snug text-ink-soft"
                  >
                    <Check size={15} className="mt-1 shrink-0 text-teal-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                to="/register"
                variant={plan.highlight ? 'primary' : 'outline'}
                size="sm"
                full
                className="mt-7"
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="Compare"
          title="Everything, side by side"
          align="center"
        />
        <div data-reveal className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-center">
            <thead>
              <tr className="border-b-2 border-sand">
                <th className="w-2/5 py-4 text-left font-sans text-[.75rem] font-bold uppercase tracking-wider text-ink-muted">
                  Feature
                </th>
                {PLANS.map((plan) => (
                  <th
                    key={plan.id}
                    className="px-3 py-4 font-display text-[1.02rem] font-600 text-ink"
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map(([label, values]) => (
                <tr
                  key={label}
                  className="border-b border-sand/70 hover:bg-cream/60"
                >
                  <td className="py-3.5 text-left text-[.92rem] font-medium text-ink">
                    {label}
                  </td>
                  {values.map((value, index) => (
                    <td key={index} className="px-3 py-3.5">
                      <Cell value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="deep">
        <SectionHead
          eyebrow="Per-visit rates"
          title="What things cost without a plan"
          body="These are floors, not quotes. The exact price is confirmed before you approve the request — there is no surge pricing and no charge for cancelling more than two hours ahead."
        />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              data-reveal
              className="flex items-center justify-between rounded-xl border border-sand bg-white px-5 py-4"
            >
              <div>
                <p className="font-semibold text-ink">{service.name}</p>
                <p className="text-[.8rem] text-ink-muted">
                  {service.duration}
                </p>
              </div>
              <p className="shrink-0 font-display text-[1.15rem] font-600 text-teal-700">
                {service.from === 0 ? 'Free' : inr(service.from)}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
