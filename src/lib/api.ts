import { supabase } from './supabase'
import type {
  ElderRecord,
  EmergencyAlertRecord,
  NotificationRecord,
  TaskRecord,
  WalletTransaction,
} from '../types/app'

/**
 * Thin data-access layer.
 *
 * The prototype discarded the result of most writes, so a rejected
 * insert failed silently. Everything here returns an explicit
 * { data, error } and callers are expected to surface `error`.
 */

export interface Result<T> {
  data: T | null
  error: string | null
}

function wrap<T>(data: T | null, error: { message: string } | null): Result<T> {
  return { data: data ?? null, error: error ? error.message : null }
}

/** True when the failure is "this table/column does not exist yet". */
export function isMissingSchema(message: string | null) {
  if (!message) return false
  return (
    message.includes('does not exist') ||
    message.includes('schema cache') ||
    message.includes('Could not find')
  )
}

/* ---------------------------------- tasks --------------------------------- */

export async function fetchTasksForFamily(userId: string) {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  return wrap(data as TaskRecord[] | null, error)
}

export async function fetchOpenTasks(excludeUserId: string) {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('status', 'open')
    .neq('user_id', excludeUserId)
    .order('created_at', { ascending: false })
  return wrap(data as TaskRecord[] | null, error)
}

export async function fetchTasksForHelper(helperId: string) {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('accepted_by', helperId)
    .order('created_at', { ascending: false })
  return wrap(data as TaskRecord[] | null, error)
}

export async function fetchTask(id: number) {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('id', id)
    .maybeSingle()
  return wrap(data as TaskRecord | null, error)
}

export async function createTask(payload: Partial<TaskRecord>) {
  const { data, error } = await supabase
    .from('tasks')
    .insert([payload])
    .select()
    .maybeSingle()
  return wrap(data as TaskRecord | null, error)
}

export async function updateTask(id: number, patch: Partial<TaskRecord>) {
  const { data, error } = await supabase
    .from('tasks')
    .update(patch)
    .eq('id', id)
    .select()
    .maybeSingle()
  return wrap(data as TaskRecord | null, error)
}

/** Accept only if still open — prevents two helpers taking one task. */
export async function acceptTask(id: number, helperId: string) {
  const { data, error } = await supabase
    .from('tasks')
    .update({
      status: 'accepted',
      accepted_by: helperId,
      accepted_at: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('status', 'open')
    .select()
    .maybeSingle()

  if (error) return wrap(null as TaskRecord | null, error)
  if (!data) {
    return {
      data: null,
      error: 'This request was just taken by another Care Partner.',
    }
  }
  return wrap(data as TaskRecord, null)
}

/* ------------------------------ notifications ----------------------------- */

export async function fetchNotifications(userId: string) {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(100)
  return wrap(data as NotificationRecord[] | null, error)
}

export async function notify(
  userId: string,
  message: string,
  taskId?: number
) {
  const payload: Record<string, unknown> = { user_id: userId, message }
  if (taskId) payload.task_id = taskId
  const { error } = await supabase.from('notifications').insert([payload])
  if (error) {
    // A notification failing must never fail the action that caused it,
    // but it should not disappear either.
    console.warn('[ElderAssist] notification not delivered:', error.message)
  }
  return { data: null, error: error ? error.message : null }
}

export async function markNotificationRead(id: number) {
  const { error } = await supabase
    .from('notifications')
    .update({ read: true })
    .eq('id', id)
  return wrap(null, error)
}

export async function markAllNotificationsRead(userId: string) {
  const { error } = await supabase
    .from('notifications')
    .update({ read: true })
    .eq('user_id', userId)
    .eq('read', false)
  return wrap(null, error)
}

/* --------------------------------- elders --------------------------------- */

export async function fetchElders(userId: string) {
  const { data, error } = await supabase
    .from('elders')
    .select('*')
    .eq('user_id', userId)
    .order('id', { ascending: true })
  return wrap(data as ElderRecord[] | null, error)
}

export async function createElder(payload: Partial<ElderRecord>) {
  const { data, error } = await supabase
    .from('elders')
    .insert([payload])
    .select()
    .maybeSingle()
  return wrap(data as ElderRecord | null, error)
}

export async function updateElder(id: number, patch: Partial<ElderRecord>) {
  const { data, error } = await supabase
    .from('elders')
    .update(patch)
    .eq('id', id)
    .select()
    .maybeSingle()
  return wrap(data as ElderRecord | null, error)
}

export async function deleteElder(id: number) {
  const { error } = await supabase.from('elders').delete().eq('id', id)
  return wrap(null, error)
}

/* -------------------------------- emergency ------------------------------- */

export async function fetchAlerts(userId: string, role: string) {
  let query = supabase
    .from('emergency_alerts')
    .select('*')
    .order('created_at', { ascending: false })

  if (role === 'family_member') query = query.eq('user_id', userId)
  else query = query.eq('status', 'active')

  const { data, error } = await query
  return wrap(data as EmergencyAlertRecord[] | null, error)
}

export async function raiseAlert(payload: Partial<EmergencyAlertRecord>) {
  const { data, error } = await supabase
    .from('emergency_alerts')
    .insert([payload])
    .select()
    .maybeSingle()
  return wrap(data as EmergencyAlertRecord | null, error)
}

export async function resolveAlert(id: number, resolverId: string) {
  const { data, error } = await supabase
    .from('emergency_alerts')
    .update({
      status: 'resolved',
      resolved_at: new Date().toISOString(),
      resolved_by: resolverId,
    })
    .eq('id', id)
    .select()
    .maybeSingle()
  return wrap(data as EmergencyAlertRecord | null, error)
}

/* --------------------------------- wallet --------------------------------- */

export async function fetchWallet(userId: string) {
  const { data, error } = await supabase
    .from('wallet_transactions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(100)
  return wrap(data as WalletTransaction[] | null, error)
}

export async function addWalletTransaction(
  payload: Partial<WalletTransaction>
) {
  const { data, error } = await supabase
    .from('wallet_transactions')
    .insert([payload])
    .select()
    .maybeSingle()
  return wrap(data as WalletTransaction | null, error)
}

/* -------------------------------- storage --------------------------------- */

export async function uploadTaskImage(file: File, userId: string) {
  const extension = file.name.split('.').pop() ?? 'jpg'
  const path = `${userId}/${Date.now()}.${extension}`
  const { error } = await supabase.storage
    .from('task-images')
    .upload(path, file, { cacheControl: '3600', upsert: false })

  if (error) return { data: null, error: error.message }

  const { data } = supabase.storage.from('task-images').getPublicUrl(path)
  return { data: data.publicUrl, error: null }
}
