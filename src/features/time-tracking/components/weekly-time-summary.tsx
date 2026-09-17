import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

export interface WeeklyTimeSummaryProps {
  periodLabel: string
  workedTime: string
  supportingText: string
  progressPercent: number
}

export function WeeklyTimeSummary({
  periodLabel,
  workedTime,
  supportingText,
  progressPercent,
}: WeeklyTimeSummaryProps) {
  return (
    <Card className="text-primary-foreground grid grid-cols-[1.1fr_1.5fr] items-end gap-4 border-white/20 bg-white/10 px-5 py-4">
      <div>
        <p className="text-xs leading-5 font-semibold tracking-[0.04em] text-white/70 uppercase">
          {periodLabel}
        </p>
        <p className="mt-0.5 text-xl leading-8 font-bold tracking-tight whitespace-nowrap min-[360px]:text-2xl">
          {workedTime}
        </p>
      </div>

      <div className="min-w-0 pb-1">
        <p className="mb-3 truncate text-sm text-white/80">{supportingText}</p>
        <Progress
          aria-label={`${workedTime}, ${supportingText}`}
          className="[&_[data-slot=progress-indicator]]:bg-primary-light h-2 bg-white/20"
          value={progressPercent}
        />
      </div>
    </Card>
  )
}
