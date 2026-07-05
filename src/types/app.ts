export type UserRole = 'family_member' | 'helper'

export interface UserProfile {
  id: string
  full_name: string | null
  phone: string | null
  city: string | null
  role: UserRole | null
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
}

export interface NotificationRecord {
  id: number
  user_id: string
  message: string
  created_at: string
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
}

export interface EmergencyAlertRecord {
  id: number
  user_id: string
  elder_name: string
  emergency_type: string
  location: string
  status: string
  created_at: string
}
