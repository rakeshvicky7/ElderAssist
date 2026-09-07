import { useEffect, useState } from 'react'
import { BadgeCheck, GraduationCap, Save, ShieldCheck, Star } from 'lucide-react'

import { PageTitle } from '../../components/app/AppShell'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { Input, Select, Textarea } from '../../components/ui/Field'
import { ErrorNote } from '../../components/ui/States'
import { useAuth } from '../../context/useAuth'
import { useToast } from '../../components/ui/toast-context'
import { CITIES, VERIFICATION_STEPS } from '../../data/content'
import { initials } from '../../lib/format'
import type { UserRole } from '../../types/app'

export default function ProfilePage() {
  const { profile, role, updateProfile } = useAuth()
  const toast = useToast()

  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [bio, setBio] = useState('')
  const [languages, setLanguages] = useState('')
  const [nextRole, setNextRole] = useState<UserRole>('family_member')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!profile) return
    setFullName(profile.full_name ?? '')
    setPhone(profile.phone ?? '')
    setCity(profile.city ?? '')
    setBio(profile.bio ?? '')
    setLanguages(profile.languages ?? '')
    setNextRole(profile.role ?? 'family_member')
  }, [profile])

  async function save(event: React.FormEvent) {
    event.preventDefault()
    setError(null)
    setBusy(true)
    const result = await updateProfile({
      full_name: fullName,
      phone,
      city,
      role: nextRole,
      bio,
      languages,
    })
    setBusy(false)

    if (!result.ok) {
      setError(result.message ?? 'Your profile could not be saved.')
      return
    }
    toast.success('Profile saved.')
  }

  const verified = profile?.verification_status === 'verified'

  return (
    <>
      <PageTitle
        title="Your profile"
        subtitle="What families and partners see about you, and how we reach you."
      />

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-7">
          <form onSubmit={save} className="space-y-5">
            {error && <ErrorNote>{error}</ErrorNote>}

            <div className="flex items-center gap-4 border-b border-sand pb-6">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-teal-700 font-display text-xl font-600 text-cream">
                {initials(fullName)}
              </span>
              <div>
                <p className="font-display text-[1.35rem] font-600 text-ink">
                  {fullName || 'Your name'}
                </p>
                <p className="text-[.88rem] text-ink-muted">
                  {role === 'helper' ? 'Care Partner' : 'Family member'}
                  {city ? ` · ${city}` : ''}
                </p>
              </div>
            </div>

            <Input
              label="Full name"
              required
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label="Phone"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+91 98765 43210"
              />
              <Select
                label="City"
                value={city}
                onChange={(event) => setCity(event.target.value)}
              >
                <option value="">Select a city</option>
                {CITIES.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </Select>
            </div>

            <Input
              label="Languages you speak"
              value={languages}
              onChange={(event) => setLanguages(event.target.value)}
              placeholder="English, Kannada, Hindi"
              hint={
                role === 'helper'
                  ? 'We match you to families whose parents speak these.'
                  : 'Used to pick a partner your parent can talk to easily.'
              }
            />

            <Textarea
              label={role === 'helper' ? 'About you' : 'Notes for partners'}
              rows={4}
              value={bio}
              onChange={(event) => setBio(event.target.value)}
              placeholder={
                role === 'helper'
                  ? 'Three years supporting elderly residents in Jayanagar. Comfortable with hospital visits and wheelchair assistance.'
                  : 'Anything a partner should know when they arrive — building access, who else lives at home, best times to visit.'
              }
            />

            <Select
              label="Account type"
              value={nextRole}
              onChange={(event) =>
                setNextRole(event.target.value as UserRole)
              }
              hint="Changing this changes which dashboard you see. Existing requests are unaffected."
            >
              <option value="family_member">Family member</option>
              <option value="helper">Care Partner</option>
            </Select>

            <Button type="submit" size="lg" disabled={busy}>
              {busy ? 'Saving…' : (<><Save size={17} /> Save changes</>)}
            </Button>
          </form>
        </Card>

        <div className="space-y-5">
          <Card className="p-7">
            <div className="flex items-center justify-between">
              <h2 className="text-[1.25rem]">Verification</h2>
              <Badge tone={verified ? 'success' : 'marigold'}>
                {verified ? (
                  <>
                    <BadgeCheck size={12} /> Verified
                  </>
                ) : (
                  (profile?.verification_status ?? 'unverified')
                )}
              </Badge>
            </div>

            {role === 'helper' ? (
              <ol className="mt-5 space-y-3">
                {VERIFICATION_STEPS.map((step, index) => (
                  <li key={step.step} className="flex items-start gap-3">
                    <span
                      className={
                        verified || index === 0
                          ? 'mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-600 text-cream'
                          : 'mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-sand bg-white text-[.6rem] font-bold text-ink-muted'
                      }
                    >
                      {verified || index === 0 ? (
                        <BadgeCheck size={13} />
                      ) : (
                        index + 1
                      )}
                    </span>
                    <div>
                      <p className="text-[.93rem] font-semibold text-ink">
                        {step.title}
                      </p>
                      <p className="text-[.82rem] leading-snug text-ink-muted">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-4 text-[.93rem] leading-relaxed text-ink-soft">
                Family accounts are verified by phone. Every Care Partner who
                can see your requests has cleared five independent checks
                including police verification.
              </p>
            )}
          </Card>

          {role === 'helper' && (
            <>
              <Card className="p-7">
                <h2 className="text-[1.25rem]">Your standing</h2>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-[2.4rem] font-600 leading-none text-teal-700">
                    {profile?.rating ? Number(profile.rating).toFixed(1) : '—'}
                  </span>
                  <span className="text-[.88rem] text-ink-muted">
                    from {profile?.completed_count ?? 0} completed visits
                  </span>
                </div>
                <div className="mt-3 flex gap-1" aria-hidden>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={17}
                      className={
                        profile?.rating &&
                        star <= Math.round(Number(profile.rating))
                          ? 'fill-marigold-400 text-marigold-400'
                          : 'text-sand'
                      }
                    />
                  ))}
                </div>
                <p className="mt-4 flex gap-2.5 text-[.85rem] leading-relaxed text-ink-soft">
                  <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal-600" />
                  Ratings are reviewed monthly. A partner below 4.3 is retrained
                  before being removed — we would rather fix than churn.
                </p>
              </Card>

              <Card className="border-marigold-200 bg-marigold-50 p-7">
                <GraduationCap size={22} className="text-marigold-500" />
                <h2 className="mt-3 text-[1.2rem]">Training modules</h2>
                <ul className="mt-4 space-y-2.5 text-[.9rem] text-ink-soft">
                  {[
                    ['Eldercare foundations', 'Completed'],
                    ['Dementia and memory support', 'Available'],
                    ['Medical escort — advanced', 'Available · pays 2.4×'],
                    ['Financial-abuse recognition', 'Available'],
                  ].map(([name, state]) => (
                    <li key={name} className="flex justify-between gap-3">
                      <span className="font-medium text-ink">{name}</span>
                      <span className="shrink-0 text-[.82rem] text-ink-muted">
                        {state}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </>
          )}
        </div>
      </div>
    </>
  )
}
