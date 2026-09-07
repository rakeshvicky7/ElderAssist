import { useCallback, useEffect, useState } from 'react'
import {
  CheckCircle2,
  MapPin,
  Phone,
  ShieldAlert,
  Siren,
  TriangleAlert,
} from 'lucide-react'

import { PageTitle } from '../../components/app/AppShell'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import { Input, Select, Textarea } from '../../components/ui/Field'
import { EmptyState, ErrorNote } from '../../components/ui/States'
import { useAuth } from '../../context/useAuth'
import { useToast } from '../../components/ui/toast-context'
import { supabase } from '../../lib/supabase'
import { fetchAlerts, fetchElders, raiseAlert, resolveAlert } from '../../lib/api'
import { longDate, timeAgo } from '../../lib/format'
import type { ElderRecord, EmergencyAlertRecord } from '../../types/app'

const types = [
  'Fall or injury',
  'Chest pain or breathlessness',
  'Unresponsive',
  'Fever or sudden illness',
  'Medication problem',
  'Locked out / cannot reach them',
  'Other urgent situation',
]

export default function EmergencyPage() {
  const { profile, role } = useAuth()
  const toast = useToast()
  const userId = profile?.id

  const [alerts, setAlerts] = useState<EmergencyAlertRecord[]>([])
  const [elders, setElders] = useState<ElderRecord[]>([])
  const [error, setError] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({
    elder_name: '',
    emergency_type: types[0],
    location: '',
    notes: '',
  })

  const load = useCallback(async () => {
    if (!userId || !role) return
    const { data, error: readError } = await fetchAlerts(userId, role)
    if (readError) setError(readError)
    setAlerts(data ?? [])
  }, [userId, role])

  useEffect(() => {
    void load()
    if (userId && role === 'family_member') {
      void fetchElders(userId).then(({ data }) => setElders(data ?? []))
    }

    // The prototype required a refresh to see a new alert. It no longer does.
    const channel = supabase
      .channel('emergency-alerts')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'emergency_alerts' },
        () => void load()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [load, role, userId])

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!userId) return
    setBusy(true)
    const { error: writeError } = await raiseAlert({
      user_id: userId,
      elder_name: form.elder_name.trim(),
      emergency_type: form.emergency_type,
      location: form.location.trim(),
      notes: form.notes.trim() || null,
      status: 'active',
    })
    setBusy(false)

    if (writeError) {
      toast.error(writeError)
      return
    }
    setOpen(false)
    setForm({ ...form, notes: '' })
    toast.success('Alert raised. Verified partners nearby are being notified.')
    void load()
  }

  async function resolve(alert: EmergencyAlertRecord) {
    if (!userId) return
    const { error: writeError } = await resolveAlert(alert.id, userId)
    if (writeError) {
      toast.error(writeError)
      return
    }
    toast.success('Alert marked resolved.')
    void load()
  }

  const active = alerts.filter((alert) => alert.status === 'active')
  const past = alerts.filter((alert) => alert.status !== 'active')

  return (
    <>
      <PageTitle
        title={role === 'helper' ? 'SOS board' : 'Emergency'}
        subtitle={
          role === 'helper'
            ? 'Active alerts from families near you. This board updates live — no need to refresh.'
            : 'Raise an alert and every verified partner near your parent is notified, along with your emergency contacts.'
        }
      />

      <Card className="mb-6 border-red-200 bg-rose-tint p-6">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <ShieldAlert size={26} className="mt-0.5 shrink-0 text-rose-alert" />
            <div className="max-w-2xl">
              <h2 className="text-[1.25rem] text-rose-alert">
                If this is a medical emergency, call 112 first
              </h2>
              <p className="mt-1.5 text-[.94rem] leading-relaxed text-ink-soft">
                ElderAssist gets a trained person to the door and calls your
                family faster than you could from abroad. It is a bridge to
                emergency services, not a replacement for them. Nothing in our
                process should ever delay an ambulance.
              </p>
            </div>
          </div>
          <div className="flex gap-2.5">
            <Button href="tel:112" variant="danger">
              <Phone size={17} /> Call 112
            </Button>
            {role === 'family_member' && (
              <Button
                variant="dark"
                onClick={() => setOpen(true)}
                className="ea-pulse"
              >
                <Siren size={17} /> Raise SOS
              </Button>
            )}
          </div>
        </div>
      </Card>

      {error && (
        <div className="mb-5">
          <ErrorNote>{error}</ErrorNote>
        </div>
      )}

      <h2 className="mb-4 text-[1.4rem]">
        Active alerts{' '}
        {active.length > 0 && (
          <span className="align-middle">
            <Badge tone="danger">{active.length}</Badge>
          </span>
        )}
      </h2>

      {active.length === 0 ? (
        <EmptyState
          icon={CheckCircle2}
          title="No active alerts"
          body={
            role === 'helper'
              ? 'Nothing urgent right now. Alerts appear here instantly when a family raises one.'
              : 'Everything is calm. If something happens, the SOS button above dispatches help and notifies every contact on the file.'
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {active.map((alert) => (
            <Card
              key={alert.id}
              className="border-red-200 bg-rose-tint p-6 ea-pulse"
            >
              <div className="flex items-start justify-between gap-3">
                <Badge tone="danger">
                  <TriangleAlert size={12} /> Active
                </Badge>
                <span className="text-[.8rem] font-semibold text-ink-muted">
                  {timeAgo(alert.created_at)}
                </span>
              </div>
              <h3 className="mt-3 text-[1.3rem] text-rose-alert">
                {alert.emergency_type}
              </h3>
              <p className="mt-1.5 font-semibold text-ink">
                {alert.elder_name}
              </p>
              <p className="mt-2 flex items-start gap-2 text-[.92rem] text-ink-soft">
                <MapPin size={15} className="mt-0.5 shrink-0" />
                {alert.location}
              </p>
              {alert.notes && (
                <p className="mt-3 rounded-xl bg-white/70 p-3.5 text-[.9rem] leading-relaxed text-ink-soft">
                  {alert.notes}
                </p>
              )}
              <Button
                size="sm"
                full
                className="mt-5"
                onClick={() => void resolve(alert)}
              >
                <CheckCircle2 size={15} />{' '}
                {role === 'helper' ? 'I am handling this' : 'Mark resolved'}
              </Button>
            </Card>
          ))}
        </div>
      )}

      {past.length > 0 && (
        <>
          <h2 className="mb-4 mt-10 text-[1.4rem]">Past alerts</h2>
          <Card className="divide-y divide-sand">
            {past.map((alert) => (
              <div
                key={alert.id}
                className="flex flex-wrap items-center justify-between gap-3 p-5"
              >
                <div>
                  <p className="font-semibold text-ink">
                    {alert.emergency_type} · {alert.elder_name}
                  </p>
                  <p className="text-[.84rem] text-ink-muted">
                    {alert.location} · raised {longDate(alert.created_at)}
                  </p>
                </div>
                <Badge tone="success">
                  <CheckCircle2 size={12} /> Resolved
                  {alert.resolved_at ? ` ${timeAgo(alert.resolved_at)}` : ''}
                </Badge>
              </div>
            ))}
          </Card>
        </>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Raise an emergency alert"
        description="This notifies every verified partner near the address and every emergency contact on your parent's file."
      >
        <form onSubmit={submit} className="space-y-5">
          {elders.length > 0 ? (
            <Select
              label="Which parent?"
              required
              value={form.elder_name}
              onChange={(event) => {
                const elder = elders.find(
                  (item) => item.full_name === event.target.value
                )
                setForm({
                  ...form,
                  elder_name: event.target.value,
                  location: elder?.address ?? form.location,
                })
              }}
            >
              <option value="">Select</option>
              {elders.map((elder) => (
                <option key={elder.id} value={elder.full_name}>
                  {elder.full_name}
                </option>
              ))}
            </Select>
          ) : (
            <Input
              label="Who is this for?"
              required
              value={form.elder_name}
              onChange={(event) =>
                setForm({ ...form, elder_name: event.target.value })
              }
              placeholder="Ramesh Iyer"
            />
          )}

          <Select
            label="What has happened?"
            required
            value={form.emergency_type}
            onChange={(event) =>
              setForm({ ...form, emergency_type: event.target.value })
            }
          >
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>

          <Input
            label="Where are they?"
            required
            value={form.location}
            onChange={(event) =>
              setForm({ ...form, location: event.target.value })
            }
            placeholder="12, 4th Block, Jayanagar, Bengaluru 560011"
          />

          <Textarea
            label="Anything a responder should know"
            rows={3}
            value={form.notes}
            onChange={(event) => setForm({ ...form, notes: event.target.value })}
            placeholder="She is conscious but cannot stand. The spare key is with the neighbour on the ground floor."
          />

          <Button type="submit" variant="danger" size="lg" full disabled={busy}>
            {busy ? 'Raising alert…' : (<><Siren size={18} /> Raise alert now</>)}
          </Button>
        </form>
      </Modal>
    </>
  )
}
