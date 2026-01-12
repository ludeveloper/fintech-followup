import { useDashboardOverview } from "../hooks"
import { formatMoney } from "../../../shared/utils/formatMoney"
import type { FinancialSummary } from "../../../shared/types/dashboard"

const balances = [
  {
    id: "total-balance",
    label: "Total balance",
    key: "totalBalance",
    tone: "dark",
    icon: "/total-balance.png",
  },
  {
    id: "total-spending",
    label: "Total spending",
    key: "totalExpense",
    tone: "light",
    icon: "/total-spending.png",
  },
  {
    id: "total-saved",
    label: "Total saved",
    key: "totalSavings",
    tone: "light",
    icon: "/total-saved.png",
  },
] as const

type BalanceKey = (typeof balances)[number]["key"]

const getSummaryEntry = (data: FinancialSummary | undefined, key: BalanceKey) =>
  data?.[key] ?? { amount: 0, currency: "USD" }

export function BalanceSummary() {
  const { data } = useDashboardOverview()

  return (
    <section className="grid gap-4 lg:grid-cols-3">
      {balances.map((item) => {
        const entry = getSummaryEntry(data, item.key)
        const amount = entry.amount ?? 0
        const currency = entry.currency ?? "USD"
        const isDark = item.tone === "dark"

        return (
					<div
						key={item.id}
						className={`flex items-center gap-4 rounded-xl p-6 ${
							isDark ? 'bg-[#2f343a] text-white' : 'bg-ink-50 text-ink-900'
						}`}
					>
						<div
							className={`flex h-12 w-12 items-center justify-center rounded-full ${
								isDark ? 'bg-[#c7f16a]' : 'bg-white'
							}`}
						>
							<img
								src={item.icon}
								alt=""
								className="h-6 w-6"
								aria-hidden="true"
							/>
						</div>
						<div className="space-y-1">
							<p
								className={`text-sm font-medium ${
									isDark ? 'text-white/60' : 'text-ink-400'
								}`}
							>
								{item.label}
							</p>
							<p
								className={`text-2xl font-semibold ${
									isDark ? 'text-white' : 'text-ink-900'
								}`}
							>
								{formatMoney(amount, currency)}
							</p>
						</div>
					</div>
				);
      })}
    </section>
  )
}
