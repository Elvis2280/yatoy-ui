import { useState } from 'react'
import { History, Timer } from 'lucide-react'
import { Tabs } from 'radix-ui'

import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import {
  WORK_HISTORY_TAB,
  WORK_HISTORY_TAB_LABEL,
  WORK_TRACKER_TAB,
  WORK_TRACKER_TAB_LABEL,
} from '@/features/time-tracking/constants/work-tracker'
import { SessionControls } from '@/features/time-tracking/components/session-controls'
import { SessionTimer } from '@/features/time-tracking/components/session-timer'
import { WorkHistory } from '@/features/time-tracking/components/work-history'
import type {
  SessionStatus,
  WorkTrackerTab,
} from '@/features/time-tracking/types/session'

const tabTriggerClassName =
  'flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/30 data-[state=active]:bg-primary-subtle data-[state=active]:text-primary-light data-[state=active]:shadow-xs data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:bg-accent data-[state=inactive]:hover:text-foreground'

export function WorkTracker() {
  const [activeTab, setActiveTab] = useState<WorkTrackerTab>(WORK_TRACKER_TAB)
  const [sessionStatus, setSessionStatus] =
    useState<SessionStatus>('not-started')

  const handleStart = () => {
    if (sessionStatus === 'not-started') {
      setSessionStatus('working')
    }
  }

  const handleBreak = () => {
    if (sessionStatus === 'working') {
      setSessionStatus('on-break')
    } else if (sessionStatus === 'on-break') {
      setSessionStatus('working')
    }
  }

  const handleFinish = () => {
    if (sessionStatus !== 'not-started') {
      setSessionStatus('not-started')
    }
  }

  return (
    <section aria-label="Work tracker">
      <Tabs.Root
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as WorkTrackerTab)}
      >
        <Tabs.List
          aria-label="Work tracking"
          className="border-border bg-card grid grid-cols-2 gap-1 rounded-2xl border p-1.5"
        >
          <Tabs.Trigger
            value={WORK_TRACKER_TAB}
            className={cn(tabTriggerClassName)}
          >
            <Timer aria-hidden="true" className="size-4" />
            {WORK_TRACKER_TAB_LABEL}
          </Tabs.Trigger>
          <Tabs.Trigger
            value={WORK_HISTORY_TAB}
            className={cn(tabTriggerClassName)}
          >
            <History aria-hidden="true" className="size-4" />
            {WORK_HISTORY_TAB_LABEL}
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value={WORK_TRACKER_TAB} className="mt-4 outline-none">
          <Card className="gap-8 px-5 py-6">
            <SessionTimer status={sessionStatus} elapsedSeconds={0} />
            <SessionControls
              status={sessionStatus}
              onStart={handleStart}
              onBreak={handleBreak}
              onFinish={handleFinish}
            />
          </Card>
        </Tabs.Content>

        <Tabs.Content value={WORK_HISTORY_TAB} className="mt-4 outline-none">
          <WorkHistory />
        </Tabs.Content>
      </Tabs.Root>
    </section>
  )
}
