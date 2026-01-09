import type { WorkingCapitalPoint } from "../../../shared/types/dashboard"
import {
  formatCompactCurrency,
  formatCurrency,
  formatShortDate,
} from "../../../shared/utils/formatters"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

type WorkingCapitalChartProps = {
  data: WorkingCapitalPoint[]
}

export function WorkingCapitalChart({ data }: WorkingCapitalChartProps) {
  return (
    <section className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-ink-400">
            Working capital
          </p>
          <h3 className="mt-2 text-lg font-semibold text-ink-900">
            Income vs expenses
          </h3>
        </div>
        <button
          type="button"
          className="rounded-full border border-ink-200 bg-ink-50 px-4 py-2 text-xs font-semibold text-ink-600"
        >
          Last 7 days
        </button>
      </div>
      <div className="mt-6 flex items-center gap-6 text-xs font-semibold text-ink-500">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-jade-500" />
          Income
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-sunset-500" />
          Expenses
        </div>
      </div>
      {data.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-ink-100 p-6 text-center text-sm text-ink-400">
          No cash activity for this range yet.
        </div>
      ) : (
        <div className="mt-6 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickFormatter={formatShortDate}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={56}
                tickFormatter={formatCompactCurrency}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 16,
                  border: "1px solid #e2e8f0",
                  fontSize: 12,
                }}
                formatter={(value) =>
                  formatCurrency(
                    typeof value === "number" ? value : Number(value),
                  )
                }
                labelFormatter={formatShortDate}
              />
              <Area
                type="monotone"
                dataKey="income"
                stroke="#10b981"
                fill="rgba(16, 185, 129, 0.2)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="expenses"
                stroke="#f97316"
                fill="rgba(249, 115, 22, 0.2)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}
