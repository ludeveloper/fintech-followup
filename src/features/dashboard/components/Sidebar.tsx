import type { ComponentPropsWithoutRef } from "react"
import {
  LayoutGrid,
  Receipt,
  FileText,
  Wallet,
  Settings,
  LifeBuoy,
  LogOut,
  X,
} from "lucide-react"
import { cn } from "../../../shared/utils/cn"

const navigation = [
  { label: "Dashboard", active: true, icon: LayoutGrid },
  { label: "Transactions", active: false, icon: Receipt },
  { label: "Invoices", active: false, icon: FileText },
  { label: "My Wallets", active: false, icon: Wallet },
  { label: "Settings", active: false, icon: Settings },
]

type SidebarProps = {
  onLogout: () => void
  onClose?: () => void
} & ComponentPropsWithoutRef<"aside">

export function Sidebar({
  onLogout,
  onClose,
  className,
  ...props
}: SidebarProps) {
  return (
    <aside
      className={cn(
        "sticky top-0 flex h-screen w-full flex-col gap-8 border-r border-ink-100 bg-white px-6 py-8",
        className,
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <img src="/fintech.png" alt="Fintech" className="h-8 w-auto" />
        </div>
        {onClose ? (
          <button
            type="button"
            className="rounded-full border border-ink-100 p-2 text-ink-500 hover:bg-ink-50"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <nav
        className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto"
        aria-label="Primary"
      >
        {navigation.map((item) => (
          <button
            key={item.label}
            type="button"
            className={cn(
              "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400",
              item.active
                ? "bg-primary-500 text-ink-900 shadow-card"
                : "text-ink-500 hover:bg-ink-50 hover:text-ink-700",
            )}
            aria-current={item.active ? "page" : undefined}
          >
            <span className="flex items-center gap-3">
              <item.icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </span>
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                item.active ? "bg-ink-900" : "bg-ink-200",
              )}
            />
          </button>
        ))}
      </nav>
      <div className="mt-auto shrink-0 space-y-2">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-ink-500 transition hover:bg-ink-50 hover:text-ink-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
        >
          <LifeBuoy className="h-4 w-4" aria-hidden="true" />
          Help
        </button>
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-ink-500 transition hover:bg-ink-50 hover:text-ink-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Logout
        </button>
      </div>
    </aside>
  )
}
