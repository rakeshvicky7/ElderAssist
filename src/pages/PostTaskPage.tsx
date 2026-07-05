import { useState } from 'react'

import DashboardLayout from '../components/dashboard/DashboardLayout'

import { supabase } from '../lib/supabase'
import { useAuth } from '../context/useAuth'

interface PostTaskPageProps {
  onNavigate: (page: string) => void
}

interface FormMessage {
  type: 'success' | 'error'
  text: string
}

type TaskPayload =
  Record<string, string | null>

const requiredColumns =
  new Set([
    'title',
    'category',
    'location',
    'budget',
    'status',
    'user_id',
  ])

function getMissingColumnName(
  message: string
) {
  const match =
    message.match(
      /'([^']+)' column of 'tasks'/
    )

  return match?.[1] ?? null
}

async function insertTaskWithSchemaFallback(
  payload: TaskPayload
) {
  const nextPayload: TaskPayload = {
    ...payload,
  }

  const skippedColumns: string[] = []
  const maxAttempts =
    Object.keys(payload).length

  for (
    let attempt = 0;
    attempt < maxAttempts;
    attempt += 1
  ) {
    const {
      error,
    } = await supabase
      .from('tasks')
      .insert([nextPayload])

    if (!error) {
      return {
        ok: true,
        skippedColumns,
        message: '',
      }
    }

    const missingColumn =
      getMissingColumnName(error.message)

    if (
      !missingColumn
      || requiredColumns.has(missingColumn)
      || !(missingColumn in nextPayload)
    ) {
      return {
        ok: false,
        skippedColumns,
        message: error.message,
      }
    }

    delete nextPayload[missingColumn]
    skippedColumns.push(missingColumn)
  }

  return {
    ok: false,
    skippedColumns,
    message:
      'Task could not be saved with the current database schema.',
  }
}

export default function PostTaskPage({
  onNavigate,
}: PostTaskPageProps) {
  const {
    user,
    role,
  } = useAuth()

  const [title, setTitle] =
    useState('')

  const [category, setCategory] =
    useState('')

  const [location, setLocation] =
    useState('')

  const [budget, setBudget] =
    useState('')

  const [description, setDescription] =
    useState('')

  const [image, setImage] =
    useState<File | null>(null)

  const [loading, setLoading] =
    useState(false)

  const [message, setMessage] =
    useState<FormMessage | null>(null)

  async function handlePostTask() {
    setMessage(null)

    if (!user) {
      setMessage({
        type: 'error',
        text: 'Please log in before creating a task.',
      })
      return
    }

    if (role !== 'family_member') {
      setMessage({
        type: 'error',
        text: 'Only family member accounts can post care requests.',
      })
      return
    }

    if (
      !title.trim()
      || !category
      || !description.trim()
      || !location.trim()
      || !budget.trim()
    ) {
      setMessage({
        type: 'error',
        text: 'Please fill in every required field.',
      })
      return
    }

    if (Number(budget) <= 0) {
      setMessage({
        type: 'error',
        text: 'Budget must be greater than zero.',
      })
      return
    }

    setLoading(true)

    let imageUrl: string | null = null

    try {
      if (image) {
        const fileName =
          `${user.id}/${Date.now()}-${image.name}`

        const {
          error: uploadError,
        } = await supabase.storage
          .from('task-images')
          .upload(fileName, image, {
            upsert: false,
          })

        if (uploadError) {
          setMessage({
            type: 'error',
            text:
              `Image upload failed: ${uploadError.message}`,
          })
          return
        }

        const {
          data,
        } = supabase.storage
          .from('task-images')
          .getPublicUrl(fileName)

        imageUrl =
          data.publicUrl
      }

      const result =
        await insertTaskWithSchemaFallback({
          title: title.trim(),
          category,
          description: description.trim(),
          location: location.trim(),
          budget: budget.trim(),
          status: 'open',
          user_id: user.id,
          image_url: imageUrl,
        })

      if (!result.ok) {
        setMessage({
          type: 'error',
          text: result.message,
        })
        return
      }

      setTitle('')
      setCategory('')
      setDescription('')
      setLocation('')
      setBudget('')
      setImage(null)

      const suffix =
        result.skippedColumns.length > 0
          ? ` The current database is missing: ${result.skippedColumns.join(', ')}. The request was saved without those fields.`
          : ''

      setMessage({
        type: 'success',
        text:
          `Task created successfully.${suffix}`,
      })
    } catch (error) {
      console.log(error)
      setMessage({
        type: 'error',
        text: 'Something went wrong while creating the task.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout onNavigate={onNavigate}>
      <div className="space-y-5">
        <div>
          <h1 className="text-3xl font-bold text-gray-950">
            Post Task
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create a care request for helpers near your family.
          </p>
        </div>

        <section className="max-w-4xl rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-950">
            Create New Task
          </h2>

          <div className="mt-6 space-y-4">
            <input
              type="text"
              placeholder="Task Title"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              className="w-full rounded-lg border border-gray-300 p-4"
            />

            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value)
              }
              className="w-full rounded-lg border border-gray-300 p-4"
            >
              <option value="">
                Select Category
              </option>
              <option>
                Medical Assistance
              </option>
              <option>
                Emergency Assistance
              </option>
              <option>
                Home Maintenance
              </option>
            </select>

            <textarea
              rows={5}
              placeholder="Task Description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              className="w-full rounded-lg border border-gray-300 p-4"
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(event) =>
                setLocation(event.target.value)
              }
              className="w-full rounded-lg border border-gray-300 p-4"
            />

            <input
              type="number"
              min="1"
              placeholder="Budget"
              value={budget}
              onChange={(event) =>
                setBudget(event.target.value)
              }
              className="w-full rounded-lg border border-gray-300 p-4"
            />

            <input
              type="file"
              accept="image/*"
              onChange={(event) =>
                setImage(
                  event.target.files?.[0] || null
                )
              }
              className="w-full rounded-lg border border-gray-300 p-4"
            />

            {image && (
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-sm text-gray-700">
                  Selected file: {image.name}
                </p>
              </div>
            )}

            {message && (
              <div
                className={
                  message.type === 'success'
                    ? 'rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700'
                    : 'rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700'
                }
              >
                {message.text}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handlePostTask}
                disabled={loading}
                className="rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {loading
                  ? 'Posting Task...'
                  : 'Post Task'}
              </button>

              <button
                onClick={() => onNavigate('my-tasks')}
                type="button"
                className="rounded-lg border border-gray-200 px-8 py-4 font-semibold text-gray-700 hover:bg-gray-50"
              >
                View Posted Tasks
              </button>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}
