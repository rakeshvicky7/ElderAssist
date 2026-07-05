import { MapPin } from 'lucide-react'

interface TaskCardProps {
  id: number
  title: string
  category: string
  location: string
  budget: string
  image_url?: string | null
  onAccept?: (id: number) => void
  onComplete?: (id: number) => void
  onViewDetails?: () => void
}

export default function TaskCard({
  id,
  title,
  category,
  location,
  budget,
  image_url,
  onAccept,
  onComplete,
  onViewDetails,
}: TaskCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition">
      {image_url && (
        <img
          src={image_url}
          alt={title}
          className="w-full h-52 object-cover"
        />
      )}

      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900">
          {title}
        </h2>

        <p className="mt-2 text-blue-600 font-medium">
          {category}
        </p>

        <div className="mt-3 flex items-center gap-2 text-gray-500">
          <MapPin size={18} />
          <span>
            {location}
          </span>
        </div>

        <h3 className="mt-5 text-3xl font-bold text-green-600">
          Rs {budget}
        </h3>

        <div className="mt-6 flex gap-3">
          {onAccept && (
            <button
              onClick={() => onAccept(id)}
              className="flex-1 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
            >
              Accept
            </button>
          )}

          {onComplete && (
            <button
              onClick={() => onComplete(id)}
              className="flex-1 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700"
            >
              Complete
            </button>
          )}

          {onViewDetails && (
            <button
              onClick={onViewDetails}
              className="flex-1 py-3 border border-gray-300 rounded-xl hover:bg-gray-100"
            >
              Details
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
