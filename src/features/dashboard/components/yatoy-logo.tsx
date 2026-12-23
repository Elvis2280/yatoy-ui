import { Clock } from 'lucide-react'
import { Link } from '@tanstack/react-router'

export function YatoyLogo() {
  return (
    <Link
      to="/dashboard"
      aria-label="Yatoy home"
      className="text-foreground focus-visible:ring-ring focus-visible:ring-offset-background flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
    >
      <Clock
        aria-hidden="true"
        className="text-primary size-7"
        strokeWidth={2}
      />
      <span className="text-[1.35rem] leading-none font-bold tracking-tight">
        Yatoy
      </span>
    </Link>
  )
}
