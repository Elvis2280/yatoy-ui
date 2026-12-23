import { ProfileMenu } from '@/features/dashboard/components/profile-menu'
import { YatoyLogo } from '@/features/dashboard/components/yatoy-logo'

export function DashboardNavbar() {
  return (
    <header className="bg-background/95 border-border sticky top-0 z-40 border-b backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4">
        <YatoyLogo />
        <ProfileMenu />
      </div>
    </header>
  )
}
