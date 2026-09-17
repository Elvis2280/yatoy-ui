import { LoginForm } from '@/features/auth/components/login-form'
import { AuthPageShell } from '@/features/auth/components/auth-page-shell'

export function LoginPage() {
  return (
    <AuthPageShell
      description="Work hours, schedules, and salary estimates in one calm workspace."
      timeSummary={{
        periodLabel: 'This week',
        workedTime: '32h 40m',
        supportingText: 'of 40h expected',
        progressPercent: 45,
      }}
    >
      <LoginForm />
    </AuthPageShell>
  )
}
