import { createContext } from 'react'

export interface Profile {
  name: string
  phone: string
  city: string
  role: string
}

export interface ProfileContextType {
  profile: Profile
  updateProfile: (
    profile: Profile
  ) => void
}

export const ProfileContext =
  createContext<ProfileContextType | null>(null)
