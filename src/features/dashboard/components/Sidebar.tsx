import clsx from "clsx"

const navigation = [
  { label: "Dashboard", active: true },
  { label: "Wallets", active: false },
  { label: "Transfers", active: false },
  { label: "Analytics", active: false },
  { label: "Settings", active: false },
]

export function Sidebar() {
  return (
    <aside className="hidden h-full flex-col gap-8 border-r border-ink-100 bg-white px-6 py-8 xl:flex">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-ink-400">
          Fintech Followup
        </p>
        <h2 className="mt-3 font-display text-xl text-ink-900">
          Ledger Desk
        </h2>
      </div>
      <nav className="flex flex-1 flex-col gap-2" aria-label="Primary">
        {navigation.map((item) => (
          <button
            key={item.label}
            type="button"
            className={clsx(
              "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition",
              item.active
                ? "bg-ink-900 text-white shadow-card"
                : "text-ink-500 hover:bg-ink-50 hover:text-ink-700",
            )}
            aria-current={item.active ? "page" : undefined}
          >
            {item.label}
            <span
              className={clsx(
                "h-2 w-2 rounded-full",
                item.active ? "bg-jade-300" : "bg-ink-200",
              )}
            />
          </button>
        ))}
      </nav>
      <div className="rounded-3xl border border-ink-100 bg-ink-50 p-4">
        <p className="text-xs uppercase tracking-[0.3em] text-ink-400">
          Team
        </p>
        <p className="mt-2 text-sm font-semibold text-ink-800">
          Luna &amp; Co. Treasury
        </p>
        <p className="mt-1 text-xs text-ink-500">8 members online</p>
        <button
          type="button"
          className="mt-4 w-full rounded-full border border-ink-200 bg-white px-3 py-2 text-xs font-semibold text-ink-700 hover:bg-ink-100"
        >
          Invite teammates
        </button>
      </div>
    </aside>
  )
}
