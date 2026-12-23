import { History } from 'lucide-react'

import { Card } from '@/components/ui/card'
import {
  WORK_HISTORY_EMPTY_DESCRIPTION,
  WORK_HISTORY_EMPTY_TITLE,
} from '@/features/time-tracking/constants/work-tracker'

export function WorkHistory() {
  return (
    <Card className="items-center gap-4 px-5 py-10 text-center">
      <span className="bg-muted text-muted-foreground flex size-14 items-center justify-center rounded-full">
        <History aria-hidden="true" className="size-6" />
      </span>
      <div className="space-y-1.5">
        <h2 className="text-foreground text-base font-semibold">
          {WORK_HISTORY_EMPTY_TITLE}
        </h2>
        <p className="text-muted-foreground mx-auto max-w-56 text-sm leading-5">
          {WORK_HISTORY_EMPTY_DESCRIPTION}
        </p>
      </div>
    </Card>
  )
}
