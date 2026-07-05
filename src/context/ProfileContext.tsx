import {
  useEffect,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import {
  ProfileContext,
  type Profile,
} from './profile-context'

export function ProfileProvider({
  children,
}: {
  children: ReactNode
}) {
  const [profile, setProfile] =
    useState<Profile>(() => {
      const savedProfile =
        localStorage.getItem(
          'elderassist-profile'
        )

      if (savedProfile) {
        return JSON.parse(savedProfile)
      }

      return {
        name: '',
        phone: '',
        city: '',
        role: '',
      }
    })

  useEffect(() => {
    localStorage.setItem(
      'elderassist-profile',
      JSON.stringify(profile)
    )
  }, [profile])

  function updateProfile(
    newProfile: Profile
  ) {
    setProfile(newProfile)
  }

  return (
    <ProfileContext.Provider
      value={{
        profile,
        updateProfile,
      }}
    >
      {children}
    </ProfileContext.Provider>
  )
}
