import { useState } from 'react'

import { useAuth } from '../context/useAuth'

interface LoginPageProps {
  onNavigate: (page: string) => void
}

export default function LoginPage({
  onNavigate,
}: LoginPageProps) {
  const { signIn } = useAuth()

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [message, setMessage] =
    useState('')

  const [isSubmitting, setIsSubmitting] =
    useState(false)

  async function handleLogin() {
    setMessage('')
    setIsSubmitting(true)

    const result =
      await signIn({
      email,
      password,
      })

    setIsSubmitting(false)

    if (!result.ok) {
      setMessage(
        result.message
          ?? 'Login failed.'
      )
      return
    }

    onNavigate('dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">

      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-lg">

        <h1 className="text-4xl font-bold text-center text-gray-900">
          Login
        </h1>

        <p className="text-center text-gray-500 mt-3">
          Welcome back to ElderAssist
        </p>

        <div className="mt-10 space-y-5">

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

          <button
            onClick={handleLogin}
            disabled={isSubmitting}
            className="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-60"
          >
            {isSubmitting
              ? 'Signing In...'
              : 'Login'}
          </button>

          {message && (
            <p className="text-sm text-red-600 text-center">
              {message}
            </p>
          )}

        </div>

      </div>

    </div>
  )
}
