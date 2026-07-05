import DashboardLayout from '../components/dashboard/DashboardLayout'
import type { TaskRecord } from '../types/app'

interface TaskDetailsPageProps {
  onNavigate: (page: string) => void
  task: TaskRecord | null
}

export default function TaskDetailsPage({
  onNavigate,
  task,
}: TaskDetailsPageProps) {
  if (!task) {
    return (
      <DashboardLayout onNavigate={onNavigate}>
        <div className="bg-white p-10 rounded-2xl shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900">
            No Task Selected
          </h1>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout onNavigate={onNavigate}>
      <div className="space-y-8">
        <h1 className="text-5xl font-bold text-gray-900">
          Task Details
        </h1>

        <div className="bg-white rounded-2xl shadow-sm p-8 max-w-5xl">
          {task.image_url && (
            <img
              src={task.image_url}
              alt="Task"
              className="w-full h-80 object-cover rounded-xl mb-8"
            />
          )}

          <h2 className="text-4xl font-bold text-gray-900">
            {task.title}
          </h2>

          <div className="mt-8 space-y-6">
            <div>
              <p className="text-sm text-gray-500">
                Category
              </p>
              <p className="text-xl text-gray-900">
                {task.category}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Description
              </p>
              <p className="text-xl text-gray-900">
                {task.description
                  ?? 'No description available.'}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Location
              </p>
              <p className="text-xl text-gray-900">
                {task.location}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Budget
              </p>
              <p className="text-xl text-gray-900">
                Rs {task.budget}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Status
              </p>
              <p className="text-xl text-gray-900 capitalize">
                {task.status}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8 max-w-5xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Task Timeline
          </h2>

          <div className="space-y-5">
            <div className="p-5 bg-gray-50 rounded-xl">
              <p className="font-semibold text-gray-900">
                Created
              </p>
              <p className="text-gray-600">
                {new Date(
                  task.created_at
                ).toLocaleString()}
              </p>
            </div>

            {task.accepted_at && (
              <div className="p-5 bg-blue-50 rounded-xl">
                <p className="font-semibold text-blue-900">
                  Accepted
                </p>
                <p className="text-blue-700">
                  {new Date(
                    task.accepted_at
                  ).toLocaleString()}
                </p>
              </div>
            )}

            {task.status === 'in-progress' && (
              <div className="p-5 bg-yellow-50 rounded-xl">
                <p className="font-semibold text-yellow-900">
                  In Progress
                </p>
                <p className="text-yellow-700">
                  Task is currently being worked on.
                </p>
              </div>
            )}

            {task.completed_at && (
              <div className="p-5 bg-green-50 rounded-xl">
                <p className="font-semibold text-green-900">
                  Completed
                </p>
                <p className="text-green-700">
                  {new Date(
                    task.completed_at
                  ).toLocaleString()}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
