import { createContext } from 'react'

import type {
  Session,
  User,
} from '@supabase/supabase-js'

import type {
  AuthActionResult,
  LoginInput,
  ProfileUpdateInput,
  RegisterInput,
  UserProfile,
  UserRole,
} from '../types/app'

export interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  profileLoading: boolean
  profile: UserProfile | null
  role: UserRole | null
  refreshProfile: () => Promise<UserProfile | null>
  signIn: (
    input: LoginInput
  ) => Promise<AuthActionResult>
  signUp: (
    input: RegisterInput
  ) => Promise<AuthActionResult>
  signOut: () => Promise<void>
  updateProfile: (
    input: ProfileUpdateInput
  ) => Promise<AuthActionResult>
}

export const AuthContext =
  createContext<AuthContextType | undefined>(
    undefined
  )
