import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { LogOut, Plus } from "lucide-react"
import { Button } from "../../../shared/ui/Button"
import { clearAuthToken } from "../../../shared/utils/auth"

export function TopBar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    clearAuthToken()
    toast.success("Signed out.")
    navigate("/sign-in", { replace: true })
  }

  return (
    <header className="flex items-center justify-between gap-6">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-ink-400">
          Overview
        </p>
        <h1 className="mt-2 font-display text-3xl text-ink-900">
          Good afternoon, Maya
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Here is a snapshot of today&apos;s cash position.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm text-ink-500 shadow-sm lg:flex">
          <span className="h-2 w-2 rounded-full bg-jade-400" />
          Last 7 days
        </div>
        <Button
          variant="secondary"
          onClick={handleLogout}
          icon={<LogOut className="h-4 w-4" aria-hidden="true" />}
        >
          Log out
        </Button>
        <Button icon={<Plus className="h-4 w-4" aria-hidden="true" />}>
          New transfer
        </Button>
      </div>
    </header>
  )
}
