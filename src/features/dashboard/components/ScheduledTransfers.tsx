import type { ScheduledTransfer } from "../../../shared/types/dashboard"
import { formatCurrency, formatDate } from "../../../shared/utils/formatters"

type ScheduledTransfersProps = {
  transfers: ScheduledTransfer[]
}

export function ScheduledTransfers({ transfers }: ScheduledTransfersProps) {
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
        {transfers.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-100 p-6 text-center text-sm text-ink-400">
            No upcoming transfers scheduled.
          </div>
        ) : (
          transfers.map((transfer) => (
            <div
              key={transfer.id}
              className="flex items-center justify-between rounded-2xl border border-ink-100 px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-ink-800">
                  {transfer.name}
                </p>
                <p className="mt-1 text-xs text-ink-400">
                  {formatDate(transfer.date)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-ink-800">
                  {formatCurrency(transfer.amount)}
                </p>
                <p className="mt-1 text-xs text-ink-400">{transfer.status}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}
