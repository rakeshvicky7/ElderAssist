import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'

import type { ReactNode } from 'react'

import type {
  Session,
  User,
} from '@supabase/supabase-js'

import { supabase } from '../lib/supabase'

import type {
  LoginInput,
  ProfileUpdateInput,
  RegisterInput,
  UserProfile,
  UserRole,
} from '../types/app'
import { AuthContext } from './auth-context'

const defaultRole: UserRole = 'family_member'

function parseRole(
  value: unknown
): UserRole | null {
  return value === 'family_member'
    || value === 'helper'
    ? value
    : null
}

function readString(
  value: unknown
) {
  return typeof value === 'string'
    && value.trim()
    ? value.trim()
    : null
}

function roleStorageKey(
  userId: string
) {
  return `elderassist-role-${userId}`
}

function getStoredRole(
  userId: string
) {
  try {
    return parseRole(
      window.localStorage.getItem(
        roleStorageKey(userId)
      )
    )
  } catch {
    return null
  }
}

function setStoredRole(
  userId: string,
  role: UserRole
) {
  try {
    window.localStorage.setItem(
      roleStorageKey(userId),
      role
    )
  } catch {
    // Local storage can be unavailable in private browsing.
  }
}

function profileFromUser(
  authUser: User
): UserProfile {
  const metadata =
    authUser.user_metadata

  const role =
    parseRole(metadata.role)
    ?? getStoredRole(authUser.id)
    ?? defaultRole

  return {
    id: authUser.id,
    full_name: readString(
      metadata.full_name
    ),
    phone: readString(metadata.phone),
    city: readString(metadata.city),
    role,
  }
}

function normalizeProfile(
  value: Partial<UserProfile> | null,
  fallback: UserProfile
): UserProfile {
  const role =
    parseRole(value?.role)
    ?? fallback.role
    ?? defaultRole

  return {
    id: fallback.id,
    full_name:
      readString(value?.full_name)
      ?? fallback.full_name,
    phone:
      readString(value?.phone)
      ?? fallback.phone,
    city:
      readString(value?.city)
      ?? fallback.city,
    role,
    bio: readString(value?.bio),
    languages: readString(value?.languages),
    avatar_url: readString(value?.avatar_url),
    verification_status:
      (value?.verification_status as UserProfile['verification_status'])
      ?? 'unverified',
    rating:
      typeof value?.rating === 'number'
        ? value.rating
        : value?.rating != null
          ? Number(value.rating)
          : null,
    completed_count:
      typeof value?.completed_count === 'number'
        ? value.completed_count
        : 0,
  }
}

/** Columns added by db/07_platform_upgrade.sql. Stripped from the payload
 *  when the database has not been migrated, so an upsert cannot fail on a
 *  column that does not exist. */
const EXTENDED_COLUMNS = [
  'bio',
  'languages',
  'avatar_url',
  'verification_status',
  'rating',
  'completed_count',
] as const

function coreProfile(profile: UserProfile) {
  const core: Record<string, unknown> = { ...profile }
  EXTENDED_COLUMNS.forEach((column) => delete core[column])
  return core
}

interface AuthProviderProps {

  children: ReactNode
}

export function AuthProvider({
  children,
}: AuthProviderProps) {

  const [user, setUser] =
    useState<User | null>(null)

  const [session, setSession] =
    useState<Session | null>(null)

  const [loading, setLoading] =
    useState(true)

  const [profile, setProfile] =
    useState<UserProfile | null>(null)

  const [profileLoading, setProfileLoading] =
    useState(false)

  const loadProfileForUser =
    useCallback(async (
      authUser: User
    ) => {
      setProfileLoading(true)

      const fallbackProfile =
        profileFromUser(authUser)

      try {
        const {
          data,
          error,
        } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .maybeSingle()

        if (error) {
          console.warn(error.message)
          setProfile(fallbackProfile)
          setStoredRole(
            authUser.id,
            fallbackProfile.role ?? defaultRole
          )
          return fallbackProfile
        }

        const nextProfile =
          normalizeProfile(
            data as Partial<UserProfile> | null,
            fallbackProfile
          )

        if (!data) {
          const {
            error: profileError,
          } = await supabase
            .from('profiles')
            .upsert([coreProfile(nextProfile)], {
              onConflict: 'id',
            })

          if (profileError) {
            console.warn(profileError.message)
          }
        }

        setProfile(nextProfile)

        setStoredRole(
          authUser.id,
          nextProfile.role ?? defaultRole
        )

        return nextProfile
      } catch (error) {
        console.warn(error)
        setProfile(fallbackProfile)
        setStoredRole(
          authUser.id,
          fallbackProfile.role ?? defaultRole
        )
        return fallbackProfile
      } finally {
        setProfileLoading(false)
      }
    }, [])

  const applySession =
    useCallback(async (
      nextSession: Session | null
    ) => {
      setLoading(true)
      setSession(nextSession)

      const nextUser =
        nextSession?.user ?? null

      setUser(nextUser)

      if (nextUser) {
        await loadProfileForUser(nextUser)
      } else {
        setProfile(null)
        setProfileLoading(false)
      }

      setLoading(false)
    }, [loadProfileForUser])

  useEffect(() => {
    let active = true

    async function loadSession() {
      const {
        data: { session: currentSession },
      } = await supabase.auth.getSession()

      if (active) {
        await applySession(currentSession)
      }
    }

    loadSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        if (active) {
          void applySession(nextSession)
        }
      }
    )

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [applySession])

  const refreshProfile =
    useCallback(async () => {
      if (!user) {
        setProfile(null)
        return null
      }

      return loadProfileForUser(user)
    }, [loadProfileForUser, user])

  const signIn =
    useCallback(async ({
      email,
      password,
    }: LoginInput) => {
      if (!email.trim() || !password) {
        return {
          ok: false,
          message:
            'Enter your email and password.',
        }
      }

      setLoading(true)

      const {
        data,
        error,
      } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (error) {
        setLoading(false)
        return {
          ok: false,
          message: error.message,
        }
      }

      const nextSession =
        data.session
        ?? (
          await supabase.auth.getSession()
        ).data.session

      await applySession(nextSession)

      return {
        ok: true,
        message: 'Login successful.',
        signedIn: true,
      }
    }, [applySession])

  const signUp =
    useCallback(async ({
      fullName,
      email,
      password,
      phone,
      city = '',
      role,
    }: RegisterInput) => {
      const nextRole =
        parseRole(role) ?? defaultRole

      if (
        !fullName.trim()
        || !email.trim()
        || !password
        || !phone.trim()
      ) {
        return {
          ok: false,
          message:
            'Fill in your name, email, password, phone, and account type.',
        }
      }

      if (password.length < 6) {
        return {
          ok: false,
          message:
            'Password must be at least 6 characters.',
        }
      }

      setLoading(true)

      const {
        data,
        error,
      } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            phone: phone.trim(),
            city: city.trim(),
            role: nextRole,
          },
        },
      })

      if (error) {
        setLoading(false)
        return {
          ok: false,
          message: error.message,
        }
      }

      if (!data.user) {
        setLoading(false)
        return {
          ok: false,
          message:
            'Registration could not create a user.',
        }
      }

      const nextProfile: UserProfile = {
        id: data.user.id,
        full_name: fullName.trim(),
        phone: phone.trim(),
        city: city.trim() || null,
        role: nextRole,
      }

      setStoredRole(
        data.user.id,
        nextRole
      )

      const {
        error: profileError,
      } = await supabase
        .from('profiles')
        .upsert([coreProfile(nextProfile)], {
          onConflict: 'id',
        })

      if (profileError) {
        console.warn(profileError.message)
      }

      if (data.session) {
        await applySession(data.session)
      } else {
        setLoading(false)
      }

      return {
        ok: true,
        message:
          data.session
            ? 'Registration successful.'
            : 'Registration successful. Please log in to continue.',
        signedIn: Boolean(data.session),
      }
    }, [applySession])

  const signOut =
    useCallback(async () => {
      await supabase.auth.signOut()
      await applySession(null)
    }, [applySession])

  const updateProfile =
    useCallback(async ({
      full_name,
      phone,
      city,
      role,
      bio,
      languages,
    }: ProfileUpdateInput) => {
      if (!user) {
        return {
          ok: false,
          message: 'Please log in first.',
        }
      }

      const nextRole =
        parseRole(role) ?? defaultRole

      const nextProfile: UserProfile = {
        id: user.id,
        full_name:
          full_name.trim() || null,
        phone:
          phone.trim() || null,
        city:
          city.trim() || null,
        role: nextRole,
        bio: bio?.trim() || null,
        languages: languages?.trim() || null,
      }

      const writePayload: Record<string, unknown> = {
        id: nextProfile.id,
        full_name: nextProfile.full_name,
        phone: nextProfile.phone,
        city: nextProfile.city,
        role: nextProfile.role,
        bio: nextProfile.bio,
        languages: nextProfile.languages,
      }

      let {
        error: profileError,
      } = await supabase
        .from('profiles')
        .upsert([writePayload], {
          onConflict: 'id',
        })

      // The bio/languages columns arrive with 07_platform_upgrade.sql.
      // Against an un-migrated database, write the core columns instead
      // of failing the whole save.
      if (
        profileError
        && /column .* does not exist|schema cache/i.test(profileError.message)
      ) {
        const retry = await supabase
          .from('profiles')
          .upsert([coreProfile(nextProfile)], { onConflict: 'id' })
        profileError = retry.error
      }

      if (profileError) {
        return {
          ok: false,
          message: profileError.message,
        }
      }

      const {
        data,
        error: authError,
      } = await supabase.auth.updateUser({
        data: {
          full_name:
            nextProfile.full_name ?? '',
          phone:
            nextProfile.phone ?? '',
          city:
            nextProfile.city ?? '',
          role: nextRole,
        },
      })

      if (authError) {
        console.warn(authError.message)
      }

      if (data.user) {
        setUser(data.user)
      }

      setProfile(nextProfile)
      setStoredRole(user.id, nextRole)

      return {
        ok: true,
        message: 'Profile updated.',
      }
    }, [user])

  const role =
    useMemo(() => {
      if (profile?.role) {
        return profile.role
      }

      return user
        ? profileFromUser(user).role
        : null
    }, [profile, user])

  return (

    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        profileLoading,
        profile,
        role,
        refreshProfile,
        signIn,
        signUp,
        signOut,
        updateProfile,
      }}
    >

      {children}

    </AuthContext.Provider>
  )
}
