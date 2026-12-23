import { Coffee, Play, Square } from 'lucide-react'

import { cn } from '@/lib/utils'
import { SESSION_HINTS } from '@/features/time-tracking/constants/work-tracker'
import type { SessionStatus } from '@/features/time-tracking/types/session'

export interface SessionControlsProps {
  status: SessionStatus
  onStart: () => void
  onBreak: () => void
  onFinish: () => void
}

const primaryButtonClassNames: Record<SessionStatus, string> = {
  'not-started':
    'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active',
  working: 'cursor-not-allowed bg-primary/15 text-primary-light/60',
  'on-break': 'cursor-not-allowed bg-primary/15 text-primary-light/60',
}

const primaryButtonLabels: Record<SessionStatus, string> = {
  'not-started': 'Start work',
  working: 'Working',
  'on-break': 'On break',
}

export function SessionControls({
  status,
  onStart,
  onBreak,
  onFinish,
}: SessionControlsProps) {
  const isStarted = status !== 'not-started'
  const isOnBreak = status === 'on-break'
  const breakLabel = isOnBreak ? 'Resume' : 'Break'

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-6">
        <div className="bg-primary/10 rounded-full p-3">
          <button
            type="button"
            onClick={onStart}
            disabled={isStarted}
            aria-label={primaryButtonLabels[status]}
            className={cn(
              'focus-visible:ring-ring/40 flex size-40 flex-col items-center justify-center gap-2 rounded-full transition-colors outline-none focus-visible:ring-[3px] disabled:pointer-events-none min-[360px]:size-44',
              primaryButtonClassNames[status],
            )}
          >
            <Play aria-hidden="true" className="size-9" fill="currentColor" />
            <span className="text-base font-semibold">
              {primaryButtonLabels[status]}
            </span>
          </button>
        </div>

        <div className="flex w-full max-w-xs items-start justify-between px-2">
          <div className="flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={onBreak}
              disabled={!isStarted}
              aria-label={breakLabel}
              className={cn(
                'focus-visible:ring-warning/30 disabled:bg-warning/10 disabled:text-warning/40 flex size-20 items-center justify-center rounded-full transition-colors outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed',
                isStarted &&
                  'bg-warning hover:bg-warning/90 active:bg-warning/80 text-amber-950',
              )}
            >
              {isOnBreak ? (
                <Play
                  aria-hidden="true"
                  className="size-7"
                  fill="currentColor"
                />
              ) : (
                <Coffee aria-hidden="true" className="size-7" />
              )}
            </button>
            <span
              className={cn(
                'text-sm font-semibold',
                isStarted ? 'text-foreground' : 'text-muted-foreground/70',
              )}
            >
              {breakLabel}
            </span>
          </div>

          <div className="flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={onFinish}
              disabled={!isStarted}
              aria-label="Finish"
              className={cn(
                'focus-visible:ring-destructive/30 disabled:bg-destructive/10 disabled:text-destructive/40 flex size-20 items-center justify-center rounded-full transition-colors outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed',
                isStarted &&
                  'bg-destructive hover:bg-destructive/90 active:bg-destructive/80 text-white',
              )}
            >
              <Square
                aria-hidden="true"
                className="size-7"
                fill="currentColor"
              />
            </button>
            <span
              className={cn(
                'text-sm font-semibold',
                isStarted ? 'text-foreground' : 'text-muted-foreground/70',
              )}
            >
              Finish
            </span>
          </div>
        </div>
      </div>

      <p className="text-muted-foreground text-center text-sm leading-5">
        {SESSION_HINTS[status]}
      </p>
    </div>
  )
}
