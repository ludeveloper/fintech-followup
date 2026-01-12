import type { HTMLAttributes } from "react"
import { Bell, ChevronDown, Menu, Search } from "lucide-react"
import { cn } from "../../../shared/utils/cn"
import { useAuth } from "../../../app/providers/AuthProvider"

type TopBarProps = HTMLAttributes<HTMLDivElement> & {
  onMenuClick?: () => void
}

export function TopBar({ onMenuClick, className, ...props }: TopBarProps) {
  const { user } = useAuth()
  const userName = user?.fullName ?? "User"
  const avatarSrc = user?.avatarUrl ?? "/avatar-default.png"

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
        <h1 className="text-2xl font-semibold text-ink-900">Dashboard</h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-full border border-ink-100 p-2 text-ink-500 transition hover:bg-ink-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
          aria-label="Search"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
        </button>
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
          <img
            src={avatarSrc}
            alt={userName}
            className="h-7 w-7 rounded-full object-cover"
          />
          <span className="hidden sm:inline">{userName}</span>
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
