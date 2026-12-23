import { DashboardGreeting } from '@/features/dashboard/components/dashboard-greeting'
import { DashboardNavbar } from '@/features/dashboard/components/dashboard-navbar'

export function DashboardPage() {
  return (
    <div className="bg-background text-foreground min-h-dvh">
      <DashboardNavbar />
      <main className="px-4 py-6">
        <DashboardGreeting />
      </main>
    </div>
  )
}
