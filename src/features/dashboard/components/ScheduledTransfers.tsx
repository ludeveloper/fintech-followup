import { ErrorState } from "../../../shared/ui/ErrorState"
import { formatDate } from "../../../shared/utils/formatDate"
import { formatMoney } from "../../../shared/utils/formatMoney"
import { getErrorMessage } from "../../../shared/api/httpError"
import type { ScheduledTransfer } from "../../../shared/types/dashboard"
import { useScheduledTransfers } from "../hooks"
import { ChevronRight } from "lucide-react"
import { ListSkeleton } from "./skeletons"

export function ScheduledTransfers() {
  const { data, isLoading, isError, error, refetch } = useScheduledTransfers()

  if (isLoading) {
    return <ListSkeleton />
  }

  if (isError) {
    return (
      <div className="p-6">
        <ErrorState
          message={getErrorMessage(error)}
          onRetry={() => refetch()}
          actionLabel="Try again"
        />
      </div>
    )
  }

  const transfers = Array.isArray(data)
    ? data
    : data && typeof data === "object" && "transfers" in data
      ? (data as { transfers?: ScheduledTransfer[] }).transfers ?? []
      : []

  const avatarPool = [
    "/avatar-3.png",
    "/avatar-4.png",
    "/avatar-5.png",
    "/avatar-6.png",
    "/avatar-7.png",
  ]

  return (
    <section className="space-y-5 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink-900">
          Scheduled Transfers
        </h3>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-xs font-semibold hover:text-ink-700"
          style={{ color: "rgba(40,160,115,1)" }}
        >
          View All
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <ul className="space-y-4">
        {transfers.map((transfer, index) => {
          const avatar =
            (transfer as { avatarUrl?: string }).avatarUrl ??
            avatarPool[index % avatarPool.length]
          const date = formatDate(transfer.date, "en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })
          const time = formatDate(transfer.date, "en-US", {
            hour: "2-digit",
            minute: "2-digit",
          })

          return (
            <li
              key={transfer.id}
              className="flex items-center justify-between rounded-2xl px-3 py-2 transition-colors hover:bg-ink-50"
            >
              <div className="flex items-center gap-3">
                <img
                  src={avatar}
                  alt={transfer.name}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-ink-900">
                    {transfer.name}
                  </p>
                  <p className="mt-1 text-xs text-ink-400">
                    {date} at {time}
                  </p>
                </div>
              </div>
              <p
                className={`text-sm font-semibold ${
                  transfer.amount < 0 ? "text-ink-900" : "text-ink-900"
                }`}
              >
                {formatMoney(transfer.amount)}
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
