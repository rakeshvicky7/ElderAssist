import { Lock, ShieldCheck, Scale, Eye, FileWarning } from 'lucide-react'
import PageHero from '../../components/site/PageHero'
import { Section, SectionHead } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import { VERIFICATION_STEPS } from '../../data/content'

export default function TrustPage() {
  return (
    <>
      <PageHero
        eyebrow="Safety & trust"
        title="You are letting a stranger into your parents' home"
        body="Everything else this company builds is worthless if this part is weak. So this page is longer and more specific than a marketing page normally is — that is deliberate."
      />

      <Section>
        <SectionHead
          eyebrow="Verification"
          title="Five checks before a first booking"
          body="A Care Partner cannot receive a single request until all five are complete and on file. There is no provisional status and no exception for urgent demand."
        />
        <div className="mt-12 space-y-4">
          {VERIFICATION_STEPS.map((step, index) => (
            <Card
              key={step.step}
              className="flex flex-col gap-5 p-7 sm:flex-row"
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 70),
              } as Record<string, string>)}
            >
              <span className="font-display text-[2.4rem] font-600 leading-none text-teal-100">
                {step.step}
              </span>
              <div>
                <h3 className="text-[1.28rem]">{step.title}</h3>
                <p className="mt-2 max-w-3xl text-[.97rem] leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="deep" id="privacy">
        <SectionHead
          eyebrow="Data & privacy"
          title="Your parent's medical file is not our asset"
          body="It is theirs. We hold it because holding it makes an emergency survivable, and we constrain ourselves accordingly."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            [
              Lock,
              'Encrypted, and scoped at the database',
              'Access is enforced by row-level security keyed to the authenticated user, not by filters in the app. A partner sees a parent’s medical summary only while a visit is open, and loses it on completion.',
            ],
            [
              Eye,
              'Every access is logged',
              'Who read what, and when. Families can request the access log for their own records at any time.',
            ],
            [
              Scale,
              'DPDP Act 2023 aligned',
              'Purpose limitation, consent records, correction and erasure on request, and breach notification. Data resides on Indian infrastructure.',
            ],
            [
              FileWarning,
              'What we will never do',
              'We do not sell data. We do not share it with insurers, lenders or advertisers. We do not train models on your parent’s health record.',
            ],
          ].map(([Icon, title, body], index) => {
            const Component = Icon as typeof Lock
            return (
              <Card
                key={title as string}
                className="p-7"
                {...({
                  'data-reveal': '',
                  'data-reveal-delay': String(index * 70),
                } as Record<string, string>)}
              >
                <Component size={24} className="text-teal-600" />
                <h3 className="mt-4 text-[1.18rem]">{title as string}</h3>
                <p className="mt-2 text-[.95rem] leading-relaxed text-ink-soft">
                  {body as string}
                </p>
              </Card>
            )
          })}
        </div>
      </Section>

      <Section id="terms">
        <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHead
            eyebrow="When it goes wrong"
            title="Our commitment, in the cases that matter"
          />
          <div data-reveal className="space-y-4">
            {[
              [
                'A partner behaves badly',
                'Report from the app or the helpline. The partner is suspended within the hour, pending investigation — not after it. You are assigned a replacement the same day.',
              ],
              [
                'Something is damaged or lost',
                '₹5 lakh liability cover per partner. Claims are handled by us with the insurer; you do not chase anyone.',
              ],
              [
                'The visit did not happen as described',
                'No evidence, no bill — automatically. If evidence exists but is disputed, you are refunded first and the investigation happens afterwards.',
              ],
              [
                'A financial-abuse concern',
                'Partners are trained to recognise and report it, including where the concern is a family member. Escalation goes to a named safeguarding lead, not a support queue.',
              ],
              [
                'A medical emergency during a visit',
                'The partner calls 112 first, then us, then you. Nothing in our process ever delays an ambulance.',
              ],
            ].map(([title, body], index) => (
              <div
                key={title}
                data-reveal
                data-reveal-delay={String(index * 60)}
                className="flex gap-4 rounded-[18px] border border-sand bg-white p-6"
              >
                <ShieldCheck
                  size={22}
                  className="mt-0.5 shrink-0 text-marigold-400"
                />
                <div>
                  <h3 className="text-[1.12rem]">{title}</h3>
                  <p className="mt-1.5 text-[.94rem] leading-relaxed text-ink-soft">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
