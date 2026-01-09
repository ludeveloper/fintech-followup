import type { Transaction } from "../../../shared/types/dashboard"
import { formatDate } from "../../../shared/utils/formatDate"
import { formatMoney } from "../../../shared/utils/formatMoney"

type RecentTransactionsProps = {
  transactions: Transaction[]
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  return (
    <section className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink-900">
          Recent transactions
        </h3>
        <button
          type="button"
          className="text-xs font-semibold text-ink-500 hover:text-ink-700"
        >
          Export
        </button>
      </div>
      <div className="mt-4 overflow-hidden rounded-2xl border border-ink-100">
        {transactions.length === 0 ? (
          <div className="p-6 text-center text-sm text-ink-400">
            No recent transactions yet.
          </div>
        ) : (
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-ink-50 text-xs uppercase tracking-[0.2em] text-ink-400">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Vendor</th>
                <th className="px-4 py-3">Account</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-t border-ink-100"
                >
                  <td className="px-4 py-3 text-xs text-ink-500">
                  {formatDate(transaction.date)}
                  </td>
                  <td className="px-4 py-3 font-semibold text-ink-800">
                    {transaction.vendor}
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-500">
                    {transaction.account}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-ink-100 px-3 py-1 text-xs font-semibold text-ink-600">
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-semibold text-ink-800">
                  {formatMoney(transaction.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}
