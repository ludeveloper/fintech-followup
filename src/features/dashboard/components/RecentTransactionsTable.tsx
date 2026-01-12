import { ChevronRight } from "lucide-react"
import { Card } from "../../../shared/ui/Card"
import { ErrorState } from "../../../shared/ui/ErrorState"
import { formatDate } from "../../../shared/utils/formatDate"
import { formatMoney } from "../../../shared/utils/formatMoney"
import { getErrorMessage } from "../../../shared/api/httpError"
import { useRecentTransactions } from "../hooks"
import { TableSkeleton } from "./skeletons"

export function RecentTransactionsTable() {
  const { data, isLoading, isError, error, refetch } = useRecentTransactions()

  if (isLoading) {
    return <TableSkeleton />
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

  const transactions = Array.isArray(data)
    ? data
    : (data as { transactions?: typeof data })?.transactions ?? []

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink-900">
          Recent Transaction
        </h3>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-xs font-semibold text-ink-500 hover:text-ink-700"
        >
          View All
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-ink-100">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-ink-50 text-xs uppercase tracking-[0.2em] text-ink-400">
            <tr>
              <th className="px-4 py-3">Name/Business</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-right">Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-t border-ink-100 transition-colors hover:bg-ink-50"
              >
                {(() => {
                  const vendor =
                    transaction.vendor ??
                    (transaction as { name?: string }).name ??
                    "Unknown"
                  const account =
                    transaction.account ??
                    (transaction as { business?: string }).business ??
                    "—"

                  return (
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-100 text-sm font-semibold text-ink-600">
                      {vendor.slice(0, 1)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink-900">
                        {vendor}
                      </p>
                      <p className="text-xs text-ink-400">
                        {account}
                      </p>
                    </div>
                  </div>
                </td>
                  )
                })()}
                <td className="px-4 py-3 text-xs font-semibold text-ink-500">
                  {transaction.status}
                </td>
                <td className="px-4 py-3 text-right text-sm font-semibold text-ink-900">
                  {formatMoney(transaction.amount)}
                </td>
                <td className="px-4 py-3 text-right text-xs text-ink-500">
                  {formatDate(transaction.date)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
