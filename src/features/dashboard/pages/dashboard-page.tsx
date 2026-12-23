import { DashboardGreeting } from '@/features/dashboard/components/dashboard-greeting'
import { DashboardNavbar } from '@/features/dashboard/components/dashboard-navbar'
import { WorkTracker } from '@/features/time-tracking/components/work-tracker'

export function DashboardPage() {
  return (
    <div className="bg-background text-foreground min-h-dvh">
      <DashboardNavbar />
      <main className="mx-auto w-full max-w-md space-y-6 px-4 py-6">
        <DashboardGreeting />
        <WorkTracker />
      </main>
    </div>
  )
}
