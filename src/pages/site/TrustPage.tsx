import { Eye, Lock, Scale, ShieldCheck, TriangleAlert } from 'lucide-react'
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
        body="So this page is longer, plainer and less flattering than a marketing page normally is. It says what we check, what we record, and — the part most platforms leave out — what we do not yet do."
      />

      <Section>
        <SectionHead
          eyebrow="Verification"
          title="What we actually check"
          body="Every helper clears these before they can accept a task. We have written them at the level we genuinely perform them, not at the level that would read best."
        />
        <div className="mt-12 space-y-4">
          {VERIFICATION_STEPS.map((step, index) => (
            <Card
              key={step.step}
              className={`flex flex-col gap-5 p-7 sm:flex-row ${
                index === VERIFICATION_STEPS.length - 1
                  ? 'border-marigold-200 bg-marigold-50'
                  : ''
              }`}
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 70),
              } as Record<string, string>)}
            >
              <span
                className={`font-display text-[2.4rem] font-600 leading-none ${
                  index === VERIFICATION_STEPS.length - 1
                    ? 'text-marigold-300'
                    : 'text-teal-100'
                }`}
              >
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

      <Section tone="deep">
        <SectionHead
          eyebrow="Being straight about it"
          title="Four things we are not, today"
          body="Every one of these is on the roadmap. None of them is finished, so none of them is claimed anywhere else on this site."
          align="center"
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {[
            [
              'We do not run police verification',
              'Helpers are identity-verified against a government photo ID. A criminal-record check through a licensed background-check provider is the single most important thing we have left to build.',
            ],
            [
              'We do not employ helpers',
              'They are independent local people who choose which tasks to take. That is what makes the economics work, and it also means we do not carry an employer’s liability for them.',
            ],
            [
              'We do not hold your money',
              'The agreed amount is settled directly with the helper. Holding it on the platform until a task is marked complete is planned, and until it exists we are not going to describe it as protection you have.',
            ],
            [
              'We have no dispute team yet',
              'There is no administrator role in the system today. If something goes wrong you contact us directly and a human deals with it, which works at our current size and will not work at ten times it.',
            ],
          ].map(([title, body], index) => (
            <Card
              key={title}
              className="p-7"
              {...({
                'data-reveal': '',
                'data-reveal-delay': String(index * 70),
              } as Record<string, string>)}
            >
              <TriangleAlert size={22} className="text-marigold-500" />
              <h3 className="mt-3.5 text-[1.15rem]">{title}</h3>
              <p className="mt-2 text-[.94rem] leading-relaxed text-ink-soft">
                {body}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="privacy">
        <SectionHead
          eyebrow="Data & privacy"
          title="Your parent's details are not our asset"
          body="We hold an address, a blood group, a list of conditions and an emergency contact because a helper arriving in a hurry needs them. That is the only reason, and we constrain ourselves to it."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            [
              Lock,
              'Enforced at the database, not in the app',
              'Access is controlled by row-level security keyed to the signed-in user, so a page cannot leak a record by forgetting a filter. Ownership rules hold even if someone calls the API directly.',
            ],
            [
              Eye,
              'Scoped to the task',
              'A helper sees what they need for the task they have accepted. They do not get a directory of elderly people, and they do not keep access after the task closes.',
            ],
            [
              Scale,
              'Not a medical record',
              'The elder profile is reference information for a person turning up at the door. It is not a health record, it is not shared with any clinician, and no clinical decision should ever be based on it.',
            ],
            [
              ShieldCheck,
              'What we will never do',
              'We do not sell data, we do not pass it to insurers or lenders, and we do not use your parent’s details for advertising. You can delete an elder profile from the app at any time.',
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

      <Section tone="white" id="terms">
        <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHead
            eyebrow="When it goes wrong"
            title="What happens, in the cases that matter"
          />
          <div data-reveal className="space-y-4">
            {[
              [
                'A helper behaves badly',
                'Report it from the task or by phone. The account is suspended while we look into it, not after. You are not asked to prove anything before we act.',
              ],
              [
                'The task was not done as described',
                'The task carries photographs, bills and timestamps, so there is usually a record rather than two accounts of the same afternoon. Where there is a genuine dispute we do not take the helper’s side by default.',
              ],
              [
                'Your parent does not want that person',
                'They can refuse any helper at the door without giving a reason, and it counts against nobody. The task returns to the open pool.',
              ],
              [
                'Something is damaged',
                'We are honest that there is no insurance behind this today. We will help you resolve it directly with the helper, and a repeated pattern removes them from the platform.',
              ],
              [
                'A medical emergency during a task',
                'The helper calls 112 first, then you, then us. Nothing in our process should ever come before an ambulance.',
              ],
            ].map(([title, body], index) => (
              <div
                key={title}
                data-reveal
                data-reveal-delay={String(index * 60)}
                className="flex gap-4 rounded-[18px] border border-sand bg-cream p-6"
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
