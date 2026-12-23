import { DUMMY_USER } from '@/constants/dummy-user'
import { getTimeBasedGreeting } from '@/features/dashboard/lib/greeting'

export function DashboardGreeting() {
  return (
    <div className="space-y-2">
      <h1 className="text-foreground text-3xl leading-tight font-bold tracking-[-0.02em]">
        {getTimeBasedGreeting()}, {DUMMY_USER.firstName}
      </h1>
      <p className="text-muted-foreground text-base leading-6">
        Keep your workday clear and on track.
      </p>
    </div>
  )
}
