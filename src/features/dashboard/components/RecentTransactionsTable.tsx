import { ChevronRight } from "lucide-react"
import { ErrorState } from "../../../shared/ui/ErrorState"
import { formatDate } from "../../../shared/utils/formatDate"
import { formatMoney } from "../../../shared/utils/formatMoney"
import { getErrorMessage } from "../../../shared/api/httpError"
import type { Transaction } from "../../../shared/types/dashboard"
import { useRecentTransactions } from "../hooks"
import { TableSkeleton } from "./skeletons"

export function RecentTransactionsTable() {
  const { data, isLoading, isError, error, refetch } = useRecentTransactions()

  if (isLoading) {
    return <TableSkeleton />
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

  const transactions = Array.isArray(data)
    ? data
    : data && typeof data === "object" && "transactions" in data
      ? (data as { transactions?: Transaction[] }).transactions ?? []
      : []

  return (
    <section className="space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink-900">
          Recent Transaction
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

      <div className="overflow-hidden rounded-2xl">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="text-xs uppercase tracking-[0.2em] text-ink-400">
            <tr>
              <th className="px-4 py-3">Name/Business</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-right">Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => {
              const name = transaction.name ?? transaction.vendor ?? "Unknown"
              const business = transaction.business ?? transaction.account ?? "—"
              const currency = transaction.currency ?? "USD"
              const image = transaction.image
              const type = transaction.type ?? transaction.status ?? "—"

              return (
                <tr
                  key={transaction.id}
                  className="border-t border-ink-100 transition-colors hover:bg-ink-50"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {image ? (
                        <img
                          src={image}
                          alt={name}
                          className="h-10 w-10 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-100 text-sm font-semibold text-ink-600">
                          {name.slice(0, 1)}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-semibold text-ink-900">
                          {name}
                        </p>
                        <p className="text-xs text-ink-400">{business}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold text-ink-500">
                    {type}
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-semibold text-ink-900">
                    {formatMoney(transaction.amount, currency)}
                  </td>
                  <td className="px-4 py-3 text-right text-xs text-ink-500">
                    {formatDate(transaction.date, "en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
