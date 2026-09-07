export type UserRole = 'family_member' | 'helper'

export type TaskStatus =
  | 'open'
  | 'accepted'
  | 'en-route'
  | 'in-progress'
  | 'completed'
  | 'cancelled'

export type Priority = 'standard' | 'urgent'

export interface UserProfile {
  id: string
  full_name: string | null
  phone: string | null
  city: string | null
  role: UserRole | null
  avatar_url?: string | null
  bio?: string | null
  languages?: string | null
  verification_status?: 'unverified' | 'pending' | 'verified' | null
  rating?: number | null
  completed_count?: number | null
}

export interface AuthActionResult {
  ok: boolean
  message?: string
  signedIn?: boolean
}

export interface LoginInput {
  email: string
  password: string
}

export interface RegisterInput {
  fullName: string
  email: string
  password: string
  phone: string
  city?: string
  role: UserRole
}

export interface ProfileUpdateInput {
  full_name: string
  phone: string
  city: string
  role: UserRole
  bio?: string
  languages?: string
}

export interface TaskRecord {
  id: number
  title: string
  category: string
  description?: string | null
  location: string
  budget: string
  status: string
  user_id: string
  image_url: string | null
  created_at: string
  accepted_at: string | null
  accepted_by: string | null
  completed_at: string | null
  /* Added by db/07_platform_upgrade.sql — all nullable so the app
     continues to work against the older schema. */
  scheduled_for?: string | null
  priority?: string | null
  elder_id?: number | null
  cancelled_at?: string | null
  completion_note?: string | null
  completion_photo_url?: string | null
  final_amount?: number | null
  rating?: number | null
  review?: string | null
  recurrence?: string | null
}

export interface NotificationRecord {
  id: number
  user_id: string
  message: string
  created_at: string
  read?: boolean | null
  kind?: string | null
  task_id?: number | null
}

export interface ElderRecord {
  id: number
  user_id: string
  full_name: string
  age: string
  blood_group: string
  medical_conditions: string
  emergency_contact: string
  address: string
  preferred_hospital: string
  created_at?: string
  photo_url?: string | null
  medications?: string | null
  mobility?: string | null
  languages?: string | null
}

export interface EmergencyAlertRecord {
  id: number
  user_id: string
  elder_name: string
  emergency_type: string
  location: string
  status: string
  created_at: string
  resolved_at?: string | null
  resolved_by?: string | null
  notes?: string | null
}

export interface WalletTransaction {
  id: number
  user_id: string
  amount: number
  kind: 'topup' | 'charge' | 'refund' | 'payout'
  description: string
  task_id: number | null
  created_at: string
}
