import type { ReactNode } from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Sidebar } from "../../features/dashboard/components/Sidebar"
import { TopBar } from "../../features/dashboard/components/TopBar"
import { useAuth } from "../providers/AuthProvider"

type DashboardLayoutProps = {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/auth/sign-in", { replace: true })
  }

  return (
    <div className="min-h-screen bg-surface">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 lg:flex">
          <Sidebar onLogout={handleLogout} />
        </aside>
        <div className="flex flex-1 flex-col">
          <TopBar onMenuClick={() => setIsMobileOpen(true)} />
          <main className="flex-1 px-6 pb-12 pt-6 lg:px-10">
            <div className="mx-auto w-full max-w-6xl">{children}</div>
          </main>
        </div>
      </div>

      {isMobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-ink-900/30"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close menu"
          />
          <div className="relative z-10 h-full w-72 bg-white shadow-card">
            <Sidebar
              onLogout={handleLogout}
              onClose={() => setIsMobileOpen(false)}
            />
          </div>
        </div>
      ) : null}
    </div>
  )
}
