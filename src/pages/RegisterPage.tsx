import { useState } from 'react'

import { useAuth } from '../context/useAuth'
import type { UserRole } from '../types/app'

interface RegisterPageProps {
  onNavigate: (page: string) => void
}

export default function RegisterPage({
  onNavigate,
}: RegisterPageProps) {
  const { signUp } = useAuth()

  const [fullName, setFullName] =
    useState('')

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [phone, setPhone] =
    useState('')

  const [role, setRole] =
    useState<UserRole>('family_member')

  const [message, setMessage] =
    useState('')

  const [isSubmitting, setIsSubmitting] =
    useState(false)

  async function handleRegister() {
    setMessage('')
    setIsSubmitting(true)

    const result =
      await signUp({
        fullName,
      email,
      password,
        phone,
        role,
      })

    setIsSubmitting(false)

    if (!result.ok) {
      setMessage(
        result.message
          ?? 'Registration failed.'
      )
      return
    }

    setFullName('')
    setEmail('')
    setPassword('')
    setPhone('')
    setRole('family_member')

    onNavigate(
      result.signedIn
        ? 'dashboard'
        : 'login'
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
      <div className="w-full max-w-lg bg-white p-10 rounded-2xl shadow-lg">
        <h1 className="text-4xl font-bold text-center text-gray-900">
          Create Account
        </h1>

        <div className="mt-10 space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) =>
              setFullName(e.target.value)
            }
            className="w-full p-4 border border-gray-300 rounded-xl"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full p-4 border border-gray-300 rounded-xl"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full p-4 border border-gray-300 rounded-xl"
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
            className="w-full p-4 border border-gray-300 rounded-xl"
          />

          <select
            value={role}
            onChange={(e) =>
              setRole(
                e.target.value as UserRole
              )
            }
            className="w-full p-4 border border-gray-300 rounded-xl"
          >
            <option value="family_member">
              Family Member
            </option>
            <option value="helper">
              Helper
            </option>
          </select>

          {message && (
            <p className="text-sm text-red-600">
              {message}
            </p>
          )}

          <button
            onClick={handleRegister}
            disabled={isSubmitting}
            className="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-60"
          >
            {isSubmitting
              ? 'Creating Account...'
              : 'Register'}
          </button>
        </div>
      </div>
    </div>
  )
}
