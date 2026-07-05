import Sidebar from './Sidebar'
import DashboardHeader from './DashboardHeader'

interface DashboardLayoutProps {

  children: React.ReactNode

  onNavigate: (page: string) => void
}

export default function DashboardLayout({
  children,
  onNavigate,
}: DashboardLayoutProps) {

  return (

    <div className="flex min-h-screen bg-gray-100">

      <Sidebar
        onNavigate={onNavigate}
      />

      <div className="flex-1 flex flex-col">

        <DashboardHeader />

        <main className="flex-1 p-5 overflow-y-auto">

          {children}

        </main>

      </div>

    </div>
  )
}
