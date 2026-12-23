import type {
  SessionStatus,
  WorkTrackerTab,
} from '@/features/time-tracking/types/session'

export const WORK_TRACKER_TAB: WorkTrackerTab = 'work-tracker'
export const WORK_HISTORY_TAB: WorkTrackerTab = 'work-history'

export const WORK_TRACKER_TAB_LABEL = 'Work Tracker'
export const WORK_HISTORY_TAB_LABEL = 'Work History'

export const SESSION_STATUS_LABELS: Record<SessionStatus, string> = {
  'not-started': 'Not started',
  working: 'Working',
  'on-break': 'On break',
}

export const SESSION_HINTS: Record<SessionStatus, string> = {
  'not-started': 'Break and Finish unlock after you start.',
  working: "You're working. Take a break or finish the session.",
  'on-break': "You're on a break. Resume when you're ready.",
}

export const WORK_HISTORY_EMPTY_TITLE = 'No work sessions yet'
export const WORK_HISTORY_EMPTY_DESCRIPTION =
  'Finished sessions will appear here once you complete your first one.'
