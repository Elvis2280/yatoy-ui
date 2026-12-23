import { cn } from '@/lib/utils'
import { SESSION_STATUS_LABELS } from '@/features/time-tracking/constants/work-tracker'
import { formatElapsedTime } from '@/features/time-tracking/lib/format-elapsed-time'
import type { SessionStatus } from '@/features/time-tracking/types/session'

export interface SessionTimerProps {
  status: SessionStatus
  elapsedSeconds: number
}

const statusBadgeClassNames: Record<SessionStatus, string> = {
  'not-started': 'bg-muted text-muted-foreground',
  working: 'bg-primary-subtle text-primary-light',
  'on-break': 'bg-warning/10 text-warning',
}

const statusDotClassNames: Record<SessionStatus, string> = {
  'not-started': 'bg-muted-foreground',
  working: 'bg-primary-light',
  'on-break': 'bg-warning',
}

export function SessionTimer({ status, elapsedSeconds }: SessionTimerProps) {
  const displayTime = formatElapsedTime(elapsedSeconds)
  const hours = Math.floor(elapsedSeconds / 3600)
  const minutes = Math.floor((elapsedSeconds % 3600) / 60)
  const seconds = elapsedSeconds % 60
  const duration = `PT${hours}H${minutes}M${seconds}S`

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-secondary-foreground text-base font-semibold">
          Current session
        </h2>
        <span
          className={cn(
            'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium',
            statusBadgeClassNames[status],
          )}
        >
          <span
            aria-hidden="true"
            className={cn('size-1.5 rounded-full', statusDotClassNames[status])}
          />
          {SESSION_STATUS_LABELS[status]}
        </span>
      </div>

      <time
        dateTime={duration}
        aria-label={`Elapsed time ${displayTime}`}
        className="text-foreground block text-center text-5xl leading-none font-bold tracking-tight tabular-nums min-[360px]:text-6xl"
      >
        {displayTime}
      </time>
    </div>
  )
}
