import { useEffect, useState, type ReactNode } from 'react'
import { Smartphone } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { MAX_MOBILE_VIEWPORT_WIDTH } from '@/constants/viewport'

export interface MobileViewportGuardProps {
  children: ReactNode
}

const mobileViewportQuery = `(max-width: ${MAX_MOBILE_VIEWPORT_WIDTH}px)`

function isMobileViewport() {
  return typeof window !== 'undefined'
    ? window.matchMedia(mobileViewportQuery).matches
    : false
}

export function MobileViewportGuard({ children }: MobileViewportGuardProps) {
  const [isMobile, setIsMobile] = useState(isMobileViewport)

  useEffect(() => {
    const viewport = window.matchMedia(mobileViewportQuery)
    const handleViewportChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches)
    }

    viewport.addEventListener('change', handleViewportChange)

    return () => viewport.removeEventListener('change', handleViewportChange)
  }, [])

  if (isMobile) {
    return children
  }

  return (
    <main className="bg-background text-foreground flex min-h-svh items-center justify-center p-6">
      <Card className="border-border bg-card w-full max-w-sm text-center">
        <CardContent className="flex flex-col items-center px-6 py-4">
          <div className="bg-primary-subtle text-primary mb-6 flex size-14 items-center justify-center rounded-full">
            <Smartphone aria-hidden="true" className="size-7" strokeWidth={2} />
          </div>
          <h1 className="text-2xl leading-tight font-bold tracking-tight">
            YaToy is mobile only
          </h1>
          <p className="text-muted-foreground mt-3 max-w-xs text-sm leading-6">
            Open this app on a phone or resize your browser to{' '}
            {MAX_MOBILE_VIEWPORT_WIDTH}px or less to continue.
          </p>
        </CardContent>
      </Card>
    </main>
  )
}
