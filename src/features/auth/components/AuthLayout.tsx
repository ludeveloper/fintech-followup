import type { ReactNode } from "react"
import { Link } from "react-router-dom"

type AuthLayoutProps = {
  title: string
  subtitle: string
  children: ReactNode
  footerLabel: string
  footerAction: string
  footerTo: string
}

export function AuthLayout({
  title,
  subtitle,
  children,
  footerLabel,
  footerAction,
  footerTo,
}: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
      <main className="flex items-center justify-center px-6 py-12 lg:px-16">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.4em] text-ink-400">
              Fintech Followup
            </p>
            <h1 className="mt-4 font-display text-3xl text-ink-900">
              {title}
            </h1>
            <p className="mt-3 text-sm text-ink-500">{subtitle}</p>
          </div>
          {children}
          <p className="mt-8 text-sm text-ink-500">
            {footerLabel}{" "}
            <Link
              to={footerTo}
              className="font-semibold text-ink-900 underline-offset-4 hover:underline"
            >
              {footerAction}
            </Link>
          </p>
        </div>
      </main>
      <aside className="relative hidden overflow-hidden bg-ink-900 lg:block">
        <div className="absolute inset-0 bg-hero-glow opacity-90" />
        <div className="absolute right-[-20%] top-[-10%] h-72 w-72 rounded-full bg-jade-500/30 blur-[80px]" />
        <div className="absolute bottom-[-15%] left-[-15%] h-80 w-80 rounded-full bg-sunset-500/20 blur-[100px]" />
        <div className="relative z-10 flex h-full flex-col justify-between px-12 py-16 text-white">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">
              Case Study
            </p>
            <h2 className="mt-6 font-display text-4xl leading-tight">
              Control every ledger. Anticipate every transfer.
            </h2>
            <p className="mt-4 max-w-sm text-sm text-white/70">
              A desktop-first finance workspace that keeps your teams aligned on
              liquidity, runway, and cash intent.
            </p>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">
              Insight
            </p>
            <p className="mt-3 text-lg font-semibold">
              96% of transfers reconciled in under 24 hours.
            </p>
            <p className="mt-2 text-sm text-white/70">
              Automated controls keep every payment aligned with policy.
            </p>
          </div>
        </div>
      </aside>
    </div>
  )
}
