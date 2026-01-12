import { Wallet, CreditCard, PiggyBank } from "lucide-react"
import { formatMoney } from "../../../shared/utils/formatMoney"

const balances = [
  {
    id: "total-balance",
    label: "Total balance",
    value: 5240.21,
    icon: Wallet,
    tone: "dark",
  },
  {
    id: "total-spending",
    label: "Total spending",
    value: 250.8,
    icon: CreditCard,
    tone: "light",
  },
  {
    id: "total-saved",
    label: "Total saved",
    value: 550.25,
    icon: PiggyBank,
    tone: "light",
  },
] as const

export function BalanceSummary() {
  return (
    <section className="grid gap-4 lg:grid-cols-3">
      {balances.map((item) => {
        const Icon = item.icon
        const isDark = item.tone === "dark"
        return (
          <div
            key={item.id}
            className={`flex items-center gap-4 rounded-3xl p-6 ${
              isDark ? "bg-[#2f343a] text-white" : "bg-ink-50 text-ink-900"
            }`}
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full ${
                isDark ? "bg-[#c7f16a]" : "bg-white"
              }`}
            >
              <Icon
                className={`h-5 w-5 ${
                  isDark ? "text-ink-900" : "text-ink-700"
                }`}
                aria-hidden="true"
              />
            </div>
            <div className="space-y-1">
              <p
                className={`text-sm font-medium ${
                  isDark ? "text-white/60" : "text-ink-400"
                }`}
              >
                {item.label}
              </p>
              <p
                className={`text-2xl font-semibold ${
                  isDark ? "text-white" : "text-ink-900"
                }`}
              >
                {formatMoney(item.value)}
              </p>
            </div>
          </div>
        )
      })}
    </section>
  )
}
