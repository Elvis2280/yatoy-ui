import { Outlet } from '@tanstack/react-router'

import { MobileViewportGuard } from '@/components/layout/mobile-viewport-guard'

function App() {
  return (
    <MobileViewportGuard>
      <Outlet />
    </MobileViewportGuard>
  )
}

export default App
