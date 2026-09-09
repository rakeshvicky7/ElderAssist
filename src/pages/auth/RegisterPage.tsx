import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, HeartHandshake, Users } from 'lucide-react'
import AuthLayout from './AuthLayout'
import Button from '../../components/ui/Button'
import { Input, Select } from '../../components/ui/Field'
import { ErrorNote } from '../../components/ui/States'
import { useAuth } from '../../context/useAuth'
import { useToast } from '../../components/ui/toast-context'
import { CITIES } from '../../data/content'
import type { UserRole } from '../../types/app'
import { cn } from '../../lib/cn'

const roleOptions: Array<{
  value: UserRole
  label: string
  body: string
  icon: typeof Users
}> = [
  {
    value: 'family_member',
    label: 'I need help for a parent',
    body: 'Post tasks with a budget and follow them to completion.',
    icon: Users,
  },
  {
    value: 'helper',
    label: 'I want to earn as a helper',
    body: 'Take tasks near you and get paid when you finish.',
    icon: HeartHandshake,
  },
]

export default function RegisterPage() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()

  const [role, setRole] = useState<UserRole>('family_member')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError(null)
    setBusy(true)
    const result = await signUp({
      fullName,
      email,
      password,
      phone,
      city,
      role,
    })
    setBusy(false)

    if (!result.ok) {
      setError(result.message ?? 'We could not create your account.')
      return
    }

    toast.success(result.message ?? 'Account created.')
    navigate(result.signedIn ? '/app' : '/login', { replace: true })
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Free on both sides. No card, no commitment — post your first task only when you actually need one."
      footer={
        <>
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-teal-700 underline underline-offset-4"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <ErrorNote>{error}</ErrorNote>}

        <fieldset>
          <legend className="mb-2.5 text-sm font-semibold text-ink">
            What brings you here?
          </legend>
          <div className="grid gap-2.5">
            {roleOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setRole(option.value)}
                aria-pressed={role === option.value}
                className={cn(
                  'flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all',
                  role === option.value
                    ? 'border-teal-600 bg-teal-50 ring-2 ring-teal-600/20'
                    : 'border-sand bg-white hover:border-teal-300'
                )}
              >
                <span
                  className={cn(
                    'grid h-10 w-10 shrink-0 place-items-center rounded-xl',
                    role === option.value
                      ? 'bg-teal-700 text-cream'
                      : 'bg-cream-deep text-ink-soft'
                  )}
                >
                  <option.icon size={19} />
                </span>
                <span>
                  <span className="block font-semibold text-ink">
                    {option.label}
                  </span>
                  <span className="block text-[.85rem] text-ink-soft">
                    {option.body}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        <Input
          label="Full name"
          required
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          placeholder="Priya Raghavan"
          autoComplete="name"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Email address"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
          <Input
            label="Phone"
            required
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+1 415 555 0134"
            hint="Include your country code"
            autoComplete="tel"
          />
        </div>

        <Select
          label={
            role === 'helper'
              ? 'City you can work in'
              : "City your parents live in"
          }
          value={city}
          onChange={(event) => setCity(event.target.value)}
          required
        >
          <option value="">Select a city</option>
          {CITIES.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name}
              {item.status === 'soon' ? ' (opening soon)' : ''}
            </option>
          ))}
        </Select>

        <Input
          label="Password"
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="At least 6 characters"
          autoComplete="new-password"
        />

        <Button type="submit" size="lg" full disabled={busy}>
          {busy ? 'Creating account…' : (<>Create account <ArrowRight size={18} /></>)}
        </Button>

        <p className="text-[.8rem] leading-relaxed text-ink-muted">
          By creating an account you agree to our terms of service and privacy
          policy. Your parents' details are shared only with the one helper
          assigned to an active task.
        </p>
      </form>
    </AuthLayout>
  )
}
