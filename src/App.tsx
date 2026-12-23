import { useEffect, useRef, useState } from 'react'
import { Outlet } from '@tanstack/react-router'
import { registerSW } from 'virtual:pwa-register'

import { MobileViewportGuard } from '@/components/layout/mobile-viewport-guard'
import { Button } from '@/components/ui/button'

function App() {
  const [isUpdateAvailable, setIsUpdateAvailable] = useState(false)
  const updateServiceWorker = useRef<(() => Promise<void>) | null>(null)

  useEffect(() => {
    if (!import.meta.env.PROD) return

    const updateSW = registerSW({
      immediate: true,
      onNeedRefresh: () => setIsUpdateAvailable(true),
    })
    updateServiceWorker.current = () => updateSW(true)
  }, [])

  return (
    <MobileViewportGuard>
      <Outlet />
      {isUpdateAvailable && (
        <aside
          aria-label="App update available"
          className="bg-card border-border fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-xl border p-4 shadow-lg"
        >
          <p className="text-foreground text-sm">A new version is available.</p>
          <div className="flex shrink-0 gap-2">
            <Button
              onClick={() => setIsUpdateAvailable(false)}
              size="sm"
              variant="outline"
            >
              Later
            </Button>
            <Button
              onClick={() => void updateServiceWorker.current?.()}
              size="sm"
            >
              Update
            </Button>
          </div>
        </aside>
      )}
    </MobileViewportGuard>
  )
}

export default App
