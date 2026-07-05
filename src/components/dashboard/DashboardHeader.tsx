import { useAuth } from '../../context/useAuth'

export default function DashboardHeader() {
  const {
    profile,
    role,
  } = useAuth()

  const accountType =
    role === 'family_member'
      ? 'Family Member'
      : 'Helper'

  return (

    <div className="bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between gap-6">

      <div>
        <h1 className="text-sm font-bold text-gray-900">
          ElderAssist
        </h1>

        <p className="mt-0.5 text-[11px] text-gray-500">
          {accountType}
        </p>
      </div>

      <div className="text-right">
        <p className="text-sm font-semibold text-gray-900">
          {profile?.full_name ?? 'My Account'}
        </p>

        {profile?.city && (
          <p className="text-xs text-gray-500">
            {profile.city}
          </p>
        )}
      </div>

    </div>
  )
}
