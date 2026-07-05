import { useAuth } from '../../context/useAuth'

interface SidebarProps {
  onNavigate: (page: string) => void
}

export default function Sidebar({
  onNavigate,
}: SidebarProps) {
  const {
    role,
    signOut,
  } = useAuth()

  const isFamilyMember =
    role === 'family_member'

  const menuItems = isFamilyMember
    ? [
        {
          label: 'Dashboard',
          page: 'dashboard',
        },
        {
          label: 'Post Task',
          page: 'post-task',
        },
        {
          label: 'Posted Tasks',
          page: 'my-tasks',
        },
        {
          label: 'Completed Tasks',
          page: 'completed-tasks',
        },
        {
          label: 'Elders',
          page: 'elders',
        },
        {
          label: 'Emergency',
          page: 'emergency',
        },
        {
          label: 'Notifications',
          page: 'notifications',
        },
        {
          label: 'Profile',
          page: 'profile',
        },
      ]
    : [
        {
          label: 'Dashboard',
          page: 'dashboard',
        },
        {
          label: 'Available Tasks',
          page: 'available-tasks',
        },
        {
          label: 'Accepted Tasks',
          page: 'accepted-tasks',
        },
        {
          label: 'Completed Tasks',
          page: 'completed-tasks',
        },
        {
          label: 'Emergency Alerts',
          page: 'emergency',
        },
        {
          label: 'Notifications',
          page: 'notifications',
        },
        {
          label: 'Profile',
          page: 'profile',
        },
      ]

  async function handleLogout() {
    await signOut()
    onNavigate('home')
  }

  return (
    <div className="w-40 bg-blue-700 text-white min-h-screen p-4">
      <h1 className="text-base font-bold mb-1">
        ElderAssist
      </h1>

      <p className="text-[11px] text-blue-100 mb-8">
        {isFamilyMember
          ? 'Family Member'
          : 'Helper'} account
      </p>

      <div className="space-y-4">
        {menuItems.map((item) => (
          <button
            key={item.page}
            onClick={() =>
              onNavigate(item.page)
            }
            className="block text-left text-sm text-blue-50 hover:text-white"
          >
            {item.label}
          </button>
        ))}

        <button
          onClick={handleLogout}
          className="mt-8 bg-red-500 px-3 py-2 rounded-md text-xs font-semibold hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
