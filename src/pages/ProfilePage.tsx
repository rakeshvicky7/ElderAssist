import { useState } from 'react'

import DashboardLayout from '../components/dashboard/DashboardLayout'

import { useAuth } from '../context/useAuth'
import type {
  UserProfile,
  UserRole,
} from '../types/app'

interface ProfilePageProps {
  onNavigate: (page: string) => void
}

interface ProfileEditorProps {
  profile: UserProfile | null
  accountRole: UserRole
}

function ProfileEditor({
  profile,
  accountRole,
}: ProfileEditorProps) {
  const { updateProfile } = useAuth()

  const [fullName, setFullName] =
    useState(profile?.full_name ?? '')

  const [phone, setPhone] =
    useState(profile?.phone ?? '')

  const [city, setCity] =
    useState(profile?.city ?? '')

  const [role, setRole] =
    useState<UserRole>(
      profile?.role ?? accountRole
    )

  const [message, setMessage] =
    useState('')

  const [isSaving, setIsSaving] =
    useState(false)

  async function saveProfile() {
    setMessage('')
    setIsSaving(true)

    const result =
      await updateProfile({
        full_name: fullName,
        phone,
        city,
        role,
      })

    setIsSaving(false)

    setMessage(
      result.message
        ?? (
          result.ok
            ? 'Profile updated.'
            : 'Profile update failed.'
        )
    )
  }

  return (
    <div className="max-w-4xl">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold text-blue-700">
            {fullName
              ? fullName[0].toUpperCase()
              : 'U'}
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              My Profile
            </h2>

            <p className="mt-1 text-gray-500">
              Manage your account details
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-6">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(event) =>
                setFullName(event.target.value)
              }
              className="w-full p-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Phone Number
            </label>

            <input
              type="text"
              value={phone}
              onChange={(event) =>
                setPhone(event.target.value)
              }
              className="w-full p-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              City
            </label>

            <input
              type="text"
              value={city}
              onChange={(event) =>
                setCity(event.target.value)
              }
              className="w-full p-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Account Type
            </label>

            <select
              value={role}
              onChange={(event) =>
                setRole(
                  event.target.value as UserRole
                )
              }
              className="w-full p-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="family_member">
                Family Member
              </option>

              <option value="helper">
                Helper
              </option>
            </select>
          </div>

          {message && (
            <p
              className={
                message.includes('updated')
                  ? 'text-sm text-green-700'
                  : 'text-sm text-red-600'
              }
            >
              {message}
            </p>
          )}

          <button
            onClick={saveProfile}
            disabled={isSaving}
            className="mt-4 px-8 py-4 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition disabled:opacity-60"
          >
            {isSaving
              ? 'Saving...'
              : 'Save Profile'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ProfilePage({
  onNavigate,
}: ProfilePageProps) {
  const {
    profile,
    role,
  } = useAuth()

  return (
    <DashboardLayout onNavigate={onNavigate}>
      {role ? (
        <ProfileEditor
          key={`${profile?.id ?? 'profile'}-${role}`}
          profile={profile}
          accountRole={role}
        />
      ) : (
        <div className="bg-white rounded-2xl p-10 shadow-sm">
          <p className="text-gray-600">
            Preparing your profile...
          </p>
        </div>
      )}
    </DashboardLayout>
  )
}
