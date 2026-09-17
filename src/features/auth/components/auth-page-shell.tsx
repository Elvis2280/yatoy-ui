import type { ReactNode } from 'react'

import { WeeklyTimeSummary } from '@/features/time-tracking/components/weekly-time-summary'
import type { WeeklyTimeSummaryProps } from '@/features/time-tracking/components/weekly-time-summary'

interface AuthPageShellProps {
  children: ReactNode
  description: string
  timeSummary: WeeklyTimeSummaryProps
}

export function AuthPageShell({
  children,
  description,
  timeSummary,
}: AuthPageShellProps) {
  return (
    <main className="bg-background text-foreground flex min-h-svh w-full flex-col overflow-x-hidden">
      <section className="bg-primary-dark text-primary-foreground px-6 pt-[max(2rem,env(safe-area-inset-top))] pb-10">
        <p className="text-[2rem] leading-none font-bold tracking-[-0.03em]">
          Yatoy
        </p>

        <div className="mt-5">
          <h1 className="text-2xl leading-[1.3] font-bold tracking-[-0.025em]">
            Track your time with clarity.
          </h1>
          <p className="mt-1 text-base leading-6 text-white/85">
            {description}
          </p>
        </div>

        <div className="mt-4 mb-2">
          <WeeklyTimeSummary {...timeSummary} />
        </div>
      </section>

      <section className="relative z-10 -mt-10 px-4">{children}</section>

      <footer className="text-muted-foreground mt-auto px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-sm">
        © Yatoy
      </footer>
    </main>
  )
}
