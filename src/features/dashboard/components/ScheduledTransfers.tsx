import { Card } from "../../../shared/ui/Card"
import { ErrorState } from "../../../shared/ui/ErrorState"
import { formatDate } from "../../../shared/utils/formatDate"
import { formatMoney } from "../../../shared/utils/formatMoney"
import { getErrorMessage } from "../../../shared/api/httpError"
import { useScheduledTransfers } from "../hooks"
import { ListSkeleton } from "./skeletons"

export function ScheduledTransfers() {
  const { data, isLoading, isError, error, refetch } = useScheduledTransfers()

  if (isLoading) {
    return <ListSkeleton />
  }

  if (isError) {
    return (
      <Card>
        <ErrorState
          message={getErrorMessage(error)}
          onRetry={() => refetch()}
          actionLabel="Try again"
        />
      </Card>
    )
  }

  const transfers = Array.isArray(data)
    ? data
    : (data as { transfers?: typeof data })?.transfers ?? []

  return (
    <Card className="space-y-5">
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

      <ul className="space-y-4">
        {transfers.map((transfer) => {
          const initials = transfer.name
            .split(" ")
            .map((word) => word[0])
            .slice(0, 2)
            .join("")
          const date = formatDate(transfer.date)
          const time = formatDate(transfer.date, "en-US", {
            hour: "2-digit",
            minute: "2-digit",
          })

          return (
            <li
              key={transfer.id}
              className="flex items-center justify-between rounded-2xl border border-ink-100 px-4 py-3 transition-colors hover:bg-ink-50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-100 text-xs font-semibold text-ink-600">
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-900">
                    {transfer.name}
                  </p>
                  <p className="mt-1 text-xs text-ink-400">
                    {date} · {time}
                  </p>
                </div>
              </div>
              <p
                className={`text-sm font-semibold ${
                  transfer.amount < 0 ? "text-sunset-600" : "text-ink-900"
                }`}
              >
                {formatMoney(transfer.amount)}
              </p>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
