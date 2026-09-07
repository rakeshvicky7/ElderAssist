import { useState } from 'react'
import { Building2, Mail, MessageSquare, Phone, Send } from 'lucide-react'
import PageHero from '../../components/site/PageHero'
import { Section } from '../../components/site/Section'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { Input, Select, Textarea } from '../../components/ui/Field'
import { useToast } from '../../components/ui/toast-context'

export default function ContactPage() {
  const toast = useToast()
  const [sending, setSending] = useState(false)

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a person, not a chatbot"
        body="The care desk is staffed 24 hours a day, every day, in eight languages. If your parent needs something now, call — do not fill in a form."
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-4">
            {[
              [
                Phone,
                'Care desk — 24/7',
                '1800 000 000',
                'tel:1800000000',
                'For anything urgent, including emergencies in progress.',
              ],
              [
                Mail,
                'Families',
                'care@elderassist.in',
                'mailto:care@elderassist.in',
                'Account questions, billing, plan changes. Replies within 4 working hours.',
              ],
              [
                MessageSquare,
                'Care Partner support',
                'partners@elderassist.in',
                'mailto:partners@elderassist.in',
                'Applications, payouts, training and disputes.',
              ],
              [
                Building2,
                'Investors & press',
                'invest@elderassist.in',
                'mailto:invest@elderassist.in',
                'Deck, data room and interview requests.',
              ],
            ].map(([Icon, title, value, href, note], index) => {
              const Component = Icon as typeof Phone
              return (
                <Card
                  key={title as string}
                  className="p-6"
                  hover
                  {...({
                    'data-reveal': '',
                    'data-reveal-delay': String(index * 70),
                  } as Record<string, string>)}
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-600">
                      <Component size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[.72rem] font-bold uppercase tracking-[.14em] text-ink-muted">
                        {title as string}
                      </p>
                      <a
                        href={href as string}
                        className="mt-1 block break-words font-display text-[1.15rem] font-600 text-teal-700 hover:text-teal-800"
                      >
                        {value as string}
                      </a>
                      <p className="mt-1.5 text-[.88rem] leading-snug text-ink-soft">
                        {note as string}
                      </p>
                    </div>
                  </div>
                </Card>
              )
            })}

            <Card className="p-6" {...({ 'data-reveal': '' } as Record<string, string>)}>
              <p className="text-[.72rem] font-bold uppercase tracking-[.14em] text-ink-muted">
                Registered office
              </p>
              <p className="mt-2 text-[.95rem] leading-relaxed text-ink-soft">
                ElderAssist Technologies Pvt. Ltd.
                <br />
                2nd Floor, 12th Main, Indiranagar
                <br />
                Bengaluru 560038, Karnataka, India
              </p>
            </Card>
          </div>

          <Card className="p-8" {...({ 'data-reveal': '' } as Record<string, string>)}>
            <h2 className="text-[1.6rem]">Send us a message</h2>
            <p className="mt-2 text-[.95rem] text-ink-soft">
              For anything that is not urgent. We answer every message from a
              named person.
            </p>

            <form
              className="mt-7 space-y-5"
              onSubmit={(event) => {
                event.preventDefault()
                setSending(true)
                window.setTimeout(() => {
                  setSending(false)
                  toast.success(
                    'Message received. Someone will reply within 4 working hours.'
                  )
                  ;(event.target as HTMLFormElement).reset()
                }, 700)
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Your name" name="name" required placeholder="Priya Raghavan" />
                <Input label="Email" name="email" type="email" required placeholder="you@example.com" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Phone (with country code)" name="phone" placeholder="+1 415 555 0134" />
                <Select label="I am writing as" name="topic" defaultValue="family">
                  <option value="family">A family member</option>
                  <option value="partner">A prospective Care Partner</option>
                  <option value="investor">An investor</option>
                  <option value="press">Press</option>
                  <option value="partnership">A partnership enquiry</option>
                </Select>
              </div>
              <Select label="Which city are your parents in?" name="city" defaultValue="">
                <option value="">Select a city</option>
                {[
                  'Bengaluru', 'Chennai', 'Hyderabad', 'Mumbai', 'Pune',
                  'Delhi NCR', 'Kochi', 'Coimbatore', 'Mysuru', 'Other',
                ].map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </Select>
              <Textarea
                label="How can we help?"
                name="message"
                required
                rows={5}
                placeholder="Tell us a little about your situation."
              />
              <Button type="submit" size="lg" full disabled={sending}>
                {sending ? 'Sending…' : (<><Send size={17} /> Send message</>)}
              </Button>
              <p className="text-[.8rem] leading-relaxed text-ink-muted">
                By sending this you agree that we may contact you about your
                enquiry. We do not add you to a mailing list and we do not share
                your details.
              </p>
            </form>
          </Card>
        </div>
      </Section>
    </>
  )
}
