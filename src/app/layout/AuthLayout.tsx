import type { ReactNode } from "react"

type AuthLayoutProps = {
  children: ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
      <main className="flex items-center justify-center bg-surface px-6 py-12 lg:px-16">
        <div className="w-full max-w-md">{children}</div>
      </main>
      <aside className="relative hidden overflow-hidden bg-ink-900 lg:flex">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(163,230,53,0.28),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(94,119,167,0.25),_transparent_55%)]" />
        <div className="absolute right-[-10%] top-[-20%] h-64 w-64 rounded-full bg-primary-500/30 blur-[80px]" />
        <div className="absolute bottom-[-15%] left-[-10%] h-72 w-72 rounded-full bg-ink-500/30 blur-[90px]" />
        <div className="relative z-10 flex h-full flex-col justify-between px-12 py-16 text-white">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/60">
              Fintech Followup
            </p>
            <h2 className="mt-6 text-3xl font-semibold leading-tight">
              Build confidence in every cash decision.
            </h2>
            <p className="mt-4 text-sm text-white/70">
              A desktop-first workspace designed to give treasury teams real
              visibility into liquidity, risk, and performance.
            </p>
          </div>
          <div className="rounded-card border border-white/15 bg-white/10 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">
              Highlight
            </p>
            <p className="mt-3 text-lg font-semibold">
              24-hour transfer reconciliation across every wallet.
            </p>
            <p className="mt-2 text-sm text-white/70">
              Automated controls keep your approvals fast and compliant.
            </p>
          </div>
        </div>
      </aside>
    </div>
  )
}
