import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const data = [
  { day: "Mon", income: 42000, expenses: 31000 },
  { day: "Tue", income: 46000, expenses: 36000 },
  { day: "Wed", income: 52000, expenses: 28000 },
  { day: "Thu", income: 48000, expenses: 34000 },
  { day: "Fri", income: 56000, expenses: 41000 },
  { day: "Sat", income: 61000, expenses: 45000 },
  { day: "Sun", income: 58000, expenses: 39000 },
]

export function WorkingCapitalChart() {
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
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <XAxis dataKey="day" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={40} />
            <Tooltip
              contentStyle={{
                borderRadius: 16,
                border: "1px solid #e2e8f0",
                fontSize: 12,
              }}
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
    </section>
  )
}
