import type { HTMLAttributes } from "react"
import {
  Bell,
  ChevronDown,
  Menu,
  Search,
} from "lucide-react"
import { cn } from "../../../shared/utils/cn"

type TopBarProps = HTMLAttributes<HTMLDivElement> & {
  onMenuClick?: () => void
}

export function TopBar({ onMenuClick, className, ...props }: TopBarProps) {
  return (
    <header
      className={cn(
        "flex items-center justify-between gap-4 border-b border-ink-100 bg-white px-6 py-4 lg:px-10",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-full border border-ink-100 p-2 text-ink-500 transition hover:bg-ink-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400 lg:hidden"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="hidden text-xs uppercase tracking-[0.35em] text-ink-400 lg:block">
          Dashboard
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <label className="relative w-full max-w-md">
          <span className="sr-only">Search</span>
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="search"
            placeholder="Search transactions, wallets, invoices"
            className="w-full rounded-full border border-ink-100 bg-ink-50 py-2 pl-9 pr-4 text-sm text-ink-700 outline-none transition focus:border-ink-200 focus:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300"
          />
        </label>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-full border border-ink-100 p-2 text-ink-500 transition hover:bg-ink-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-ink-100 bg-white px-3 py-2 text-sm font-semibold text-ink-700 transition hover:bg-ink-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
          aria-haspopup="menu"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-500 text-xs font-bold text-ink-900">
            AM
          </span>
          <span className="hidden sm:inline">Alex Morgan</span>
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
