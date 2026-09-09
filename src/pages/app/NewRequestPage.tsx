import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarPlus, ImagePlus, Info, X, Zap } from 'lucide-react'

import { PageTitle } from '../../components/app/AppShell'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { Input, Select, Textarea } from '../../components/ui/Field'
import { ErrorNote } from '../../components/ui/States'
import { useAuth } from '../../context/useAuth'
import { useToast } from '../../components/ui/toast-context'
import { createTask, fetchElders, uploadTaskImage } from '../../lib/api'
import { TASKS } from '../../data/content'
import { inr } from '../../lib/format'
import type { ElderRecord } from '../../types/app'
import { cn } from '../../lib/cn'

export default function NewRequestPage() {
  const { profile } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()

  const [elders, setElders] = useState<ElderRecord[]>([])
  const [category, setCategory] = useState(TASKS[0].name)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState(profile?.city ?? '')
  const [budget, setBudget] = useState('')
  const [elderId, setElderId] = useState('')
  const [scheduledFor, setScheduledFor] = useState('')
  const [priority, setPriority] = useState<'standard' | 'urgent'>('standard')
  const [recurrence, setRecurrence] = useState('none')
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const selected = TASKS.find((task) => task.name === category)

  useEffect(() => {
    if (!profile?.id) return
    void fetchElders(profile.id).then(({ data }) => {
      setElders(data ?? [])
      if (data?.length) {
        setElderId(String(data[0].id))
        if (!location && data[0].address) setLocation(data[0].address)
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.id])

  useEffect(() => {
    if (selected && !budget) setBudget(String(selected.low))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category])

  useEffect(() => {
    if (!file) {
      setPreview(null)
      return
    }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!profile?.id) return

    setError(null)

    const amount = Number(budget)
    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Enter a budget as a number, in rupees.')
      return
    }
    if (selected && selected.low > 0 && amount < selected.low / 2) {
      setError(
        `Families usually post ${inr(selected.low)}–${inr(selected.high)} for ${selected.name}. ` +
          'You can offer less, but it is unlikely to be accepted.'
      )
      return
    }

    setBusy(true)

    let imageUrl: string | null = null
    if (file) {
      const upload = await uploadTaskImage(file, profile.id)
      if (upload.error) {
        setBusy(false)
        setError(`The photograph could not be uploaded: ${upload.error}`)
        return
      }
      imageUrl = upload.data
    }

    const { error: writeError } = await createTask({
      title: title.trim(),
      category,
      description: description.trim() || null,
      location: location.trim(),
      budget: String(amount),
      status: 'open',
      user_id: profile.id,
      image_url: imageUrl,
      priority,
      recurrence,
      elder_id: elderId ? Number(elderId) : null,
      scheduled_for: scheduledFor
        ? new Date(scheduledFor).toISOString()
        : null,
    })

    setBusy(false)

    if (writeError) {
      setError(writeError)
      return
    }

    toast.success('Request posted. Verified helpers nearby can see it now.')
    navigate('/app/requests')
  }

  return (
    <>
      <PageTitle
        title="Post a task"
        subtitle="The more specific you are, the faster a local helper accepts it — and the fewer phone calls you get."
      />

      <form onSubmit={handleSubmit} className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5">
          <Card className="p-7">
            <h2 className="text-[1.25rem]">What do you need?</h2>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {TASKS.filter((task) => task.slug !== 'emergency').map((task) => (
                <button
                  key={task.slug}
                  type="button"
                  onClick={() => {
                    setCategory(task.name)
                    setBudget(String(task.low))
                  }}
                  aria-pressed={category === task.name}
                  className={cn(
                    'rounded-xl border p-3.5 text-left transition-all',
                    category === task.name
                      ? 'border-teal-600 bg-teal-50 ring-2 ring-teal-600/20'
                      : 'border-sand bg-white hover:border-teal-300'
                  )}
                >
                  <span className="block text-[.92rem] font-semibold text-ink">
                    {task.name}
                  </span>
                  <span className="block text-[.78rem] text-ink-muted">
                    {inr(task.low)}–{inr(task.high)} · {task.duration}
                  </span>
                </button>
              ))}
            </div>
          </Card>

          <Card className="space-y-5 p-7">
            <h2 className="text-[1.25rem]">Details</h2>

            <Input
              label="Short title"
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Cardiology follow-up at Manipal, Old Airport Road"
              hint="What a helper will see first."
            />

            <Textarea
              label="Description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={5}
              placeholder="Appointment is at 11:00 with Dr. Nair. Appa uses a walking stick and will need help with the stairs at the entrance. Please photograph the prescription and the next appointment slip."
              hint="Access, mobility, what to bring, what to bring back."
            />

            {elders.length > 0 && (
              <Select
                label="Which parent is this for?"
                value={elderId}
                onChange={(event) => {
                  setElderId(event.target.value)
                  const elder = elders.find(
                    (item) => String(item.id) === event.target.value
                  )
                  if (elder?.address) setLocation(elder.address)
                }}
              >
                <option value="">Not specified</option>
                {elders.map((elder) => (
                  <option key={elder.id} value={elder.id}>
                    {elder.full_name}
                  </option>
                ))}
              </Select>
            )}

            <Input
              label="Address or area"
              required
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="4th Block, Jayanagar, Bengaluru 560011"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label="When?"
                type="datetime-local"
                value={scheduledFor}
                onChange={(event) => setScheduledFor(event.target.value)}
                hint="Leave blank for as soon as possible."
              />
              <Select
                label="Repeat"
                value={recurrence}
                onChange={(event) => setRecurrence(event.target.value)}
              >
                <option value="none">One time only</option>
                <option value="weekly">Every week</option>
                <option value="fortnightly">Every two weeks</option>
                <option value="monthly">Every month</option>
                <option value="quarterly">Every three months</option>
              </Select>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-ink">Priority</p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {([
                  ['standard', 'Standard', 'Matched within a few hours.'],
                  ['urgent', 'Urgent', 'Pushed to the top of the pool. +25%.'],
                ] as const).map(([value, label, note]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setPriority(value)}
                    aria-pressed={priority === value}
                    className={cn(
                      'rounded-xl border p-4 text-left transition-all',
                      priority === value
                        ? value === 'urgent'
                          ? 'border-rose-alert bg-rose-tint ring-2 ring-red-200'
                          : 'border-teal-600 bg-teal-50 ring-2 ring-teal-600/20'
                        : 'border-sand bg-white hover:border-teal-300'
                    )}
                  >
                    <span className="flex items-center gap-1.5 font-semibold text-ink">
                      {value === 'urgent' && (
                        <Zap size={15} className="text-rose-alert" />
                      )}
                      {label}
                    </span>
                    <span className="block text-[.82rem] text-ink-muted">
                      {note}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          <Card className="p-7">
            <h2 className="text-[1.25rem]">Budget</h2>
            <div className="mt-4">
              <Input
                label="Amount (₹)"
                type="number"
                min={0}
                required
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
                placeholder="799"
                hint={
                  selected && selected.low > 0
                    ? `Families usually post ${inr(selected.low)}–${inr(selected.high)} for this.`
                    : undefined
                }
              />
            </div>
            <div className="mt-5 space-y-2 border-t border-sand pt-4 text-[.86rem]">
              <div className="flex justify-between text-ink-soft">
                <span>The helper receives</span>
                <span className="font-semibold text-ink">
                  {inr(Number(budget || 0))}
                </span>
              </div>
              <div className="flex justify-between text-ink-soft">
                <span>ElderAssist fee</span>
                <span className="font-semibold text-ink">{inr(0)}</span>
              </div>
              <div className="flex justify-between text-ink-soft">
                <span>Materials &amp; purchases</span>
                <span className="font-semibold text-ink">At cost, on the bill</span>
              </div>
            </div>
            <p className="mt-4 flex gap-2 rounded-xl bg-teal-50 p-3.5 text-[.83rem] leading-relaxed text-teal-800">
              <Info size={15} className="mt-0.5 shrink-0" />
              Nothing is charged until the task is marked complete. Set the
              amount you think the job is worth — a task nobody accepts usually
              just needs a higher one.
            </p>
          </Card>

          <Card className="p-7">
            <h2 className="text-[1.25rem]">Photograph</h2>
            <p className="mt-1.5 text-[.88rem] leading-relaxed text-ink-soft">
              Optional but useful — a prescription, the broken tap, the medicine
              strip you want refilled.
            </p>

            {preview ? (
              <div className="relative mt-4">
                <img
                  src={preview}
                  alt="Selected"
                  className="h-44 w-full rounded-xl border border-sand object-cover"
                />
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="absolute right-2.5 top-2.5 rounded-full bg-white/95 p-1.5 text-ink shadow"
                  aria-label="Remove photograph"
                >
                  <X size={15} />
                </button>
              </div>
            ) : (
              <label className="mt-4 flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-sand bg-cream py-9 text-center transition-colors hover:border-teal-300 hover:bg-teal-50">
                <ImagePlus size={24} className="text-teal-600" />
                <span className="text-[.88rem] font-semibold text-ink-soft">
                  Add a photograph
                </span>
                <span className="text-[.76rem] text-ink-muted">
                  JPG or PNG, up to 5 MB
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) =>
                    setFile(event.target.files?.[0] ?? null)
                  }
                />
              </label>
            )}
          </Card>

          {error && <ErrorNote>{error}</ErrorNote>}

          <Button type="submit" size="lg" full disabled={busy}>
            {busy ? 'Posting…' : (<><CalendarPlus size={18} /> Post request</>)}
          </Button>
        </div>
      </form>
    </>
  )
}
