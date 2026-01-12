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
          Recent transactions
        </h3>
        <button
          type="button"
          className="text-xs font-semibold text-ink-500 hover:text-ink-700"
        >
          View all
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-ink-100">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-ink-50 text-xs uppercase tracking-[0.2em] text-ink-400">
            <tr>
              <th className="px-4 py-3">Vendor</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-t border-ink-100 transition-colors hover:bg-ink-50"
              >
                <td className="px-4 py-3 font-semibold text-ink-900">
                  {transaction.vendor}
                </td>
                <td className="px-4 py-3 text-xs text-ink-500">
                  {formatDate(transaction.date)}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-ink-100 px-3 py-1 text-xs font-semibold text-ink-600">
                    {transaction.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-sm font-semibold text-ink-900">
                  {formatMoney(transaction.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
