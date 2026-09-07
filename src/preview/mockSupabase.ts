/* ---------------------------------------------------------------------------
   A small in-memory stand-in for the Supabase client, used ONLY by the
   standalone demo build (vite.demo.config.ts aliases src/lib/supabase.ts
   to this file). It implements the exact surface src/lib/api.ts and
   AuthContext use — a chainable query builder, auth, storage and realtime
   channels — against the fixtures in ./fixtures.

   Writes mutate the in-memory tables, so the demo behaves like the real
   product: accept a request and it moves, add a parent and it appears,
   rate a visit and the partner's average changes. Nothing persists across
   a page reload, which is the point.
   --------------------------------------------------------------------------- */

import {
  ALERTS,
  ELDERS,
  FAMILY_ID,
  HELPER_ID,
  NOTIFICATIONS,
  PROFILES,
  TASKS,
  WALLET,
} from './fixtures'

type Cell = unknown
type Row = Record<string, Cell>

/** The shape AuthContext consumes; deliberately loose, like the real SDK. */
interface MockSession {
  access_token: string
  token_type: string
  expires_in: number
  expires_at: number
  refresh_token: string
  user: {
    id: string
    aud: string
    role: string
    email: string
    app_metadata: Row
    user_metadata: Row
    created_at: string
  }
}

interface QueryResult {
  data: Row | Row[] | null
  error: { message: string } | null
}

const db: Record<string, Row[]> = {
  profiles: Object.values(PROFILES) as Row[],
  tasks: [...TASKS] as Row[],
  elders: [...ELDERS] as Row[],
  notifications: [...NOTIFICATIONS] as Row[],
  wallet_transactions: [...WALLET] as Row[],
  emergency_alerts: [...ALERTS] as Row[],
}

const nextId = (table: string) =>
  db[table].reduce((max, row) => Math.max(max, Number(row.id) || 0), 0) + 1

/* ------------------------------- realtime -------------------------------- */

type Listener = () => void
const listeners = new Set<Listener>()

function broadcast() {
  // Mirrors the debounce a real websocket round trip gives you.
  window.setTimeout(() => listeners.forEach((fn) => fn()), 60)
}

/* ------------------------------ auth state ------------------------------- */

const SESSION_KEY = 'elderassist-demo-session'

function readStoredUser(): string | null {
  try {
    return window.sessionStorage.getItem(SESSION_KEY)
  } catch {
    return null
  }
}

function writeStoredUser(id: string | null) {
  try {
    if (id) window.sessionStorage.setItem(SESSION_KEY, id)
    else window.sessionStorage.removeItem(SESSION_KEY)
  } catch {
    /* private browsing */
  }
}

let currentUserId: string | null = readStoredUser()

const authListeners = new Set<(event: string, session: MockSession | null) => void>()

function makeSession(id: string | null): MockSession | null {
  if (!id) return null
  const profile = db.profiles.find((row) => row.id === id) ?? PROFILES[FAMILY_ID]
  return {
    access_token: 'demo',
    token_type: 'bearer',
    expires_in: 86400,
    expires_at: Math.floor(Date.now() / 1000) + 86400,
    refresh_token: 'demo',
    user: {
      id,
      aud: 'authenticated',
      role: 'authenticated',
      email:
        profile.role === 'helper'
          ? 'partner@elderassist.in'
          : 'family@elderassist.in',
      app_metadata: { provider: 'email' },
      user_metadata: {
        full_name: profile.full_name,
        phone: profile.phone,
        city: profile.city,
        role: profile.role,
      },
      created_at: new Date().toISOString(),
    },
  }
}

function emitAuth(event: string) {
  const session = makeSession(currentUserId)
  authListeners.forEach((fn) => fn(event, session))
}

/* --------------------------- the query builder --------------------------- */

interface Filter {
  op: 'eq' | 'neq'
  column: string
  value: unknown
}

class Query implements PromiseLike<QueryResult> {
  private table: string
  private filters: Filter[] = []
  private orderBy: { column: string; ascending: boolean } | null = null
  private limitTo: number | null = null
  private single = false
  private mode: 'select' | 'insert' | 'update' | 'delete' | 'upsert' = 'select'
  private payload: Row[] = []

  constructor(table: string) {
    this.table = table
  }

  select(_columns?: string) {
    void _columns
    return this
  }

  insert(rows: Row[]) {
    this.mode = 'insert'
    this.payload = rows
    return this
  }

  upsert(rows: Row[], _options?: unknown) {
    void _options
    this.mode = 'upsert'
    this.payload = rows
    return this
  }

  update(patch: Row) {
    this.mode = 'update'
    this.payload = [patch]
    return this
  }

  delete() {
    this.mode = 'delete'
    return this
  }

  eq(column: string, value: unknown) {
    this.filters.push({ op: 'eq', column, value })
    return this
  }

  neq(column: string, value: unknown) {
    this.filters.push({ op: 'neq', column, value })
    return this
  }

  order(column: string, options?: { ascending?: boolean }) {
    this.orderBy = { column, ascending: options?.ascending !== false }
    return this
  }

  limit(count: number) {
    this.limitTo = count
    return this
  }

  maybeSingle() {
    this.single = true
    return this
  }

  private matches(row: Row) {
    return this.filters.every((filter) =>
      filter.op === 'eq'
        ? row[filter.column] === filter.value
        : row[filter.column] !== filter.value
    )
  }

  private run() {
    const table = db[this.table] ?? (db[this.table] = [])

    if (this.mode === 'insert' || this.mode === 'upsert') {
      const written = this.payload.map((row) => {
        if (this.mode === 'upsert') {
          const existing = table.find((item) => item.id === row.id)
          if (existing) {
            Object.assign(existing, row)
            return existing
          }
        }
        const created = {
          created_at: new Date().toISOString(),
          ...row,
          id: row.id ?? nextId(this.table),
        }
        table.unshift(created)
        return created
      })
      broadcast()
      return written
    }

    if (this.mode === 'update') {
      const hit = table.filter((row) => this.matches(row))
      hit.forEach((row) => Object.assign(row, this.payload[0]))
      broadcast()
      return hit
    }

    if (this.mode === 'delete') {
      const keep = table.filter((row) => !this.matches(row))
      db[this.table] = keep
      broadcast()
      return []
    }

    let rows = table.filter((row) => this.matches(row))

    if (this.orderBy) {
      const { column, ascending } = this.orderBy
      rows = [...rows].sort((a, b) => {
        const left = a[column]
        const right = b[column]
        const cmp =
          typeof left === 'string' && typeof right === 'string'
            ? left.localeCompare(right)
            : Number(left ?? 0) - Number(right ?? 0)
        return ascending ? cmp : -cmp
      })
    }

    if (this.limitTo != null) rows = rows.slice(0, this.limitTo)
    return rows.map((row) => ({ ...row }))
  }

  then<TResult1 = QueryResult, TResult2 = never>(
    onfulfilled?:
      | ((value: QueryResult) => TResult1 | PromiseLike<TResult1>)
      | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
  ): PromiseLike<TResult1 | TResult2> {
    // A short delay so loading states and skeletons are actually exercised.
    return new Promise<QueryResult>((resolve) => {
      window.setTimeout(() => {
        const rows = this.run()
        resolve({
          data: this.single ? (rows[0] ?? null) : rows,
          error: null,
        })
      }, 180)
    }).then(onfulfilled, onrejected)
  }
}

/* --------------------------------- client -------------------------------- */

export const supabase = {
  from(table: string) {
    return new Query(table)
  },

  auth: {
    async getSession() {
      return { data: { session: makeSession(currentUserId) }, error: null }
    },

    onAuthStateChange(
      callback: (event: string, session: MockSession | null) => void
    ) {
      authListeners.add(callback)
      return {
        data: {
          subscription: {
            unsubscribe() {
              authListeners.delete(callback)
            },
          },
        },
      }
    },

    async signInWithPassword({ email }: { email: string }) {
      // Any credentials work in the demo. An address containing "partner",
      // "helper" or "care" signs you in on the Care Partner side.
      const wantsHelper = /partner|helper|care|sunitha|chethan/i.test(email)
      currentUserId = wantsHelper ? HELPER_ID : FAMILY_ID
      writeStoredUser(currentUserId)
      const session = makeSession(currentUserId)
      emitAuth('SIGNED_IN')
      return { data: { session, user: session?.user }, error: null }
    },

    async signUp({ options }: { options?: { data?: Row } }) {
      const role = options?.data?.role as string | undefined
      currentUserId = role === 'helper' ? HELPER_ID : FAMILY_ID
      const profile = db.profiles.find((row) => row.id === currentUserId)
      if (profile && options?.data) {
        const patch = options.data
        if (patch.full_name) profile.full_name = patch.full_name
        if (patch.phone) profile.phone = patch.phone
        if (patch.city) profile.city = patch.city
      }
      writeStoredUser(currentUserId)
      const session = makeSession(currentUserId)
      emitAuth('SIGNED_IN')
      return { data: { session, user: session?.user }, error: null }
    },

    async signOut() {
      currentUserId = null
      writeStoredUser(null)
      emitAuth('SIGNED_OUT')
      return { error: null }
    },

    async updateUser({ data }: { data: Row }) {
      const profile = db.profiles.find((row) => row.id === currentUserId)
      if (profile) Object.assign(profile, data)
      return { data: { user: makeSession(currentUserId)?.user }, error: null }
    },
  },

  channel(_name: string) {
    const handlers: Listener[] = []
    const channel = {
      on(_event: string, _config: unknown, handler: Listener) {
        handlers.push(handler)
        return channel
      },
      subscribe() {
        handlers.forEach((handler) => listeners.add(handler))
        return channel
      },
      _handlers: handlers,
    }
    return channel
  },

  removeChannel(channel: { _handlers?: Listener[] }) {
    channel._handlers?.forEach((handler) => listeners.delete(handler))
  },

  storage: {
    from(_bucket: string) {
      return {
        async upload(path: string, file: File) {
          // Keep the object URL so the uploaded photograph really appears.
          uploadedUrls.set(path, URL.createObjectURL(file))
          return { data: { path }, error: null }
        },
        getPublicUrl(path: string) {
          return { data: { publicUrl: uploadedUrls.get(path) ?? '' } }
        },
      }
    },
  },
}

const uploadedUrls = new Map<string, string>()

/** Used by the demo chrome to offer a one-click role switch. */
export function demoSignInAs(role: 'family_member' | 'helper') {
  currentUserId = role === 'helper' ? HELPER_ID : FAMILY_ID
  writeStoredUser(currentUserId)
  emitAuth('SIGNED_IN')
}

export function demoCurrentRole(): string | null {
  if (!currentUserId) return null
  const role = db.profiles.find((row) => row.id === currentUserId)?.role
  return typeof role === 'string' ? role : null
}
