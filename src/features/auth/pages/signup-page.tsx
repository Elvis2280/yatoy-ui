import { AuthPageShell } from '@/features/auth/components/auth-page-shell'
import { SignupForm } from '@/features/auth/components/signup-form'

export function SignupPage() {
  return (
    <AuthPageShell
      description="Create your account to keep work hours organized from day one."
      timeSummary={{
        periodLabel: 'This week',
        workedTime: '0h 00m',
        supportingText: 'ready to begin',
        progressPercent: 4,
      }}
    >
      <SignupForm />
    </AuthPageShell>
  )
}
