import type { ReactNode } from "react"

type AuthLayoutProps = {
  children: ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[1fr_1fr]">
      <main className="flex items-center justify-center bg-white px-6 py-12 lg:px-16">
        <div className="w-full max-w-md">{children}</div>
      </main>
      <aside className="relative hidden items-center justify-center overflow-hidden bg-ink-900 lg:flex lg:max-w-[50vw] lg:w-full">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(163,230,53,0.28),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(94,119,167,0.25),_transparent_55%)]" />
        <img
          src="/register-cover.png"
          alt="Register cover"
          className="relative z-10 h-full w-full object-cover object-center"
        />
      </aside>
    </div>
  )
}
