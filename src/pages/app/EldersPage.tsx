import { useCallback, useEffect, useState } from 'react'
import {
  Droplet,
  Heart,
  Hospital,
  MapPin,
  Pencil,
  Phone,
  Pill,
  Plus,
  Trash2,
  Users,
} from 'lucide-react'

import { PageTitle } from '../../components/app/AppShell'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Badge from '../../components/ui/Badge'
import { Input, Select, Textarea } from '../../components/ui/Field'
import { CardSkeleton, EmptyState, ErrorNote } from '../../components/ui/States'
import { useAuth } from '../../context/useAuth'
import { useToast } from '../../components/ui/toast-context'
import {
  createElder,
  deleteElder,
  fetchElders,
  updateElder,
} from '../../lib/api'
import type { ElderRecord } from '../../types/app'

const blank = {
  full_name: '',
  age: '',
  blood_group: '',
  medical_conditions: '',
  medications: '',
  emergency_contact: '',
  address: '',
  preferred_hospital: '',
  mobility: '',
  languages: '',
}

export default function EldersPage() {
  const { profile } = useAuth()
  const toast = useToast()
  const userId = profile?.id

  const [elders, setElders] = useState<ElderRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<ElderRecord | null>(null)
  const [form, setForm] = useState({ ...blank })
  const [busy, setBusy] = useState(false)
  const [confirming, setConfirming] = useState<ElderRecord | null>(null)

  const load = useCallback(async () => {
    if (!userId) return
    const { data, error: readError } = await fetchElders(userId)
    if (readError) setError(readError)
    setElders(data ?? [])
    setLoading(false)
  }, [userId])

  useEffect(() => {
    void load()
  }, [load])

  function openNew() {
    setEditing(null)
    setForm({ ...blank })
    setOpen(true)
  }

  function openEdit(elder: ElderRecord) {
    setEditing(elder)
    setForm({
      full_name: elder.full_name ?? '',
      age: elder.age ?? '',
      blood_group: elder.blood_group ?? '',
      medical_conditions: elder.medical_conditions ?? '',
      medications: elder.medications ?? '',
      emergency_contact: elder.emergency_contact ?? '',
      address: elder.address ?? '',
      preferred_hospital: elder.preferred_hospital ?? '',
      mobility: elder.mobility ?? '',
      languages: elder.languages ?? '',
    })
    setOpen(true)
  }

  async function save(event: React.FormEvent) {
    event.preventDefault()
    if (!userId) return
    setBusy(true)

    const result = editing
      ? await updateElder(editing.id, form)
      : await createElder({ ...form, user_id: userId })

    setBusy(false)

    if (result.error) {
      toast.error(result.error)
      return
    }

    setOpen(false)
    toast.success(editing ? 'Profile updated.' : 'Parent profile added.')
    void load()
  }

  async function remove(elder: ElderRecord) {
    const { error: writeError } = await deleteElder(elder.id)
    setConfirming(null)
    if (writeError) {
      toast.error(writeError)
      return
    }
    toast.success('Profile removed.')
    void load()
  }

  return (
    <>
      <PageTitle
        title="My parents"
        subtitle="The file a Care Partner or a paramedic sees. Keep it current — in an emergency it is the only thing that speaks for them."
        action={
          <Button onClick={openNew}>
            <Plus size={17} /> Add a parent
          </Button>
        }
      />

      {error && (
        <div className="mb-5">
          <ErrorNote>{error}</ErrorNote>
        </div>
      )}

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : elders.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No parent profiles yet"
          body="Add your mother or father — name, address, blood group, conditions, medication and emergency contacts. It takes five minutes and it never has to be done again."
          actionLabel="Add a parent"
          onAction={openNew}
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {elders.map((elder) => (
            <Card key={elder.id} className="p-7" hover>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-marigold-100 font-display text-lg font-600 text-marigold-600">
                    {elder.full_name.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <h2 className="text-[1.3rem] leading-tight">
                      {elder.full_name}
                    </h2>
                    <p className="text-[.85rem] text-ink-muted">
                      {elder.age ? `${elder.age} years` : 'Age not recorded'}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(elder)}
                    aria-label={`Edit ${elder.full_name}`}
                    className="rounded-lg p-2 text-ink-muted hover:bg-teal-50 hover:text-teal-700"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => setConfirming(elder)}
                    aria-label={`Remove ${elder.full_name}`}
                    className="rounded-lg p-2 text-ink-muted hover:bg-rose-tint hover:text-rose-alert"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {elder.blood_group && (
                  <Badge tone="danger">
                    <Droplet size={12} /> {elder.blood_group}
                  </Badge>
                )}
                {elder.mobility && <Badge tone="info">{elder.mobility}</Badge>}
                {elder.languages && (
                  <Badge tone="neutral">{elder.languages}</Badge>
                )}
              </div>

              <dl className="mt-5 space-y-3 border-t border-sand pt-4 text-[.9rem]">
                {[
                  [MapPin, 'Address', elder.address],
                  [Heart, 'Conditions', elder.medical_conditions],
                  [Pill, 'Medication', elder.medications],
                  [Hospital, 'Preferred hospital', elder.preferred_hospital],
                  [Phone, 'Emergency contact', elder.emergency_contact],
                ].map(([Icon, label, value]) => {
                  if (!value) return null
                  const Component = Icon as typeof MapPin
                  return (
                    <div key={label as string} className="flex gap-3">
                      <Component
                        size={15}
                        className="mt-1 shrink-0 text-teal-600"
                      />
                      <div>
                        <dt className="text-[.72rem] font-bold uppercase tracking-[.1em] text-ink-muted">
                          {label as string}
                        </dt>
                        <dd className="text-ink-soft">{value as string}</dd>
                      </div>
                    </div>
                  )
                })}
              </dl>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? `Edit ${editing.full_name}` : 'Add a parent'}
        description="Everything here is encrypted and visible only to you and to a partner during an active visit."
        width="max-w-2xl"
      >
        <form onSubmit={save} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Full name"
              required
              value={form.full_name}
              onChange={(event) =>
                setForm({ ...form, full_name: event.target.value })
              }
              placeholder="Ramesh Iyer"
            />
            <Input
              label="Age"
              value={form.age}
              onChange={(event) => setForm({ ...form, age: event.target.value })}
              placeholder="74"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Select
              label="Blood group"
              value={form.blood_group}
              onChange={(event) =>
                setForm({ ...form, blood_group: event.target.value })
              }
            >
              <option value="">Not known</option>
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(
                (group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                )
              )}
            </Select>
            <Select
              label="Mobility"
              value={form.mobility}
              onChange={(event) =>
                setForm({ ...form, mobility: event.target.value })
              }
            >
              <option value="">Not specified</option>
              <option value="Fully mobile">Fully mobile</option>
              <option value="Walking stick">Walking stick</option>
              <option value="Walker">Walker</option>
              <option value="Wheelchair">Wheelchair</option>
              <option value="Bedridden">Bedridden</option>
            </Select>
          </div>

          <Input
            label="Home address"
            value={form.address}
            onChange={(event) =>
              setForm({ ...form, address: event.target.value })
            }
            placeholder="12, 4th Block, Jayanagar, Bengaluru 560011"
          />

          <Textarea
            label="Medical conditions"
            rows={3}
            value={form.medical_conditions}
            onChange={(event) =>
              setForm({ ...form, medical_conditions: event.target.value })
            }
            placeholder="Anything a partner or paramedic should know immediately."
          />

          <Textarea
            label="Current medication"
            rows={3}
            value={form.medications}
            onChange={(event) =>
              setForm({ ...form, medications: event.target.value })
            }
            placeholder="Name, dose and timing. Used for refill tracking."
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Preferred hospital"
              value={form.preferred_hospital}
              onChange={(event) =>
                setForm({ ...form, preferred_hospital: event.target.value })
              }
              placeholder="Manipal, Old Airport Road"
            />
            <Input
              label="Emergency contact"
              value={form.emergency_contact}
              onChange={(event) =>
                setForm({ ...form, emergency_contact: event.target.value })
              }
              placeholder="+91 98765 43210 — neighbour, Mrs. Shanthi"
            />
          </div>

          <Input
            label="Languages they are comfortable in"
            value={form.languages}
            onChange={(event) =>
              setForm({ ...form, languages: event.target.value })
            }
            placeholder="Tamil, English"
            hint="We match a partner who speaks one of these."
          />

          <div className="flex gap-3 pt-2">
            <Button type="submit" full disabled={busy}>
              {busy ? 'Saving…' : editing ? 'Save changes' : 'Add parent'}
            </Button>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(confirming)}
        onClose={() => setConfirming(null)}
        title="Remove this profile?"
        description={`${confirming?.full_name ?? ''} will be removed from your account. Past requests are kept, but this profile cannot be recovered.`}
      >
        <div className="flex gap-3">
          <Button
            variant="danger"
            full
            onClick={() => confirming && void remove(confirming)}
          >
            Remove profile
          </Button>
          <Button variant="outline" onClick={() => setConfirming(null)}>
            Keep it
          </Button>
        </div>
      </Modal>
    </>
  )
}
