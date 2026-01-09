const transfers = [
  {
    name: "Cloud hosting invoice",
    date: "Oct 19, 2025",
    amount: "-$18,400.00",
    status: "Scheduled",
  },
  {
    name: "Series B interest payout",
    date: "Oct 21, 2025",
    amount: "-$9,840.00",
    status: "Queued",
  },
  {
    name: "Partner rebate",
    date: "Oct 22, 2025",
    amount: "+$6,240.00",
    status: "Incoming",
  },
]

export function ScheduledTransfers() {
  return (
    <section className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink-900">
          Scheduled transfers
        </h3>
        <button
          type="button"
          className="text-xs font-semibold text-ink-500 hover:text-ink-700"
        >
          Manage
        </button>
      </div>
      <div className="mt-6 space-y-4">
        {transfers.map((transfer) => (
          <div
            key={transfer.name}
            className="flex items-center justify-between rounded-2xl border border-ink-100 px-4 py-3"
          >
            <div>
              <p className="text-sm font-semibold text-ink-800">
                {transfer.name}
              </p>
              <p className="mt-1 text-xs text-ink-400">{transfer.date}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-ink-800">
                {transfer.amount}
              </p>
              <p className="mt-1 text-xs text-ink-400">{transfer.status}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
