import { useState } from "react"
import { ErrorState } from "../../../shared/ui/ErrorState"
import { formatDate } from "../../../shared/utils/formatDate"
import { formatMoney } from "../../../shared/utils/formatMoney"
import { getErrorMessage } from "../../../shared/api/httpError"
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { Card } from "../../../shared/ui/Card"
import { useWorkingCapitalSeries } from "../hooks"
import { ChartSkeleton } from "./skeletons"

export function WorkingCapitalChart() {
  const [range, setRange] = useState("7d")
  const { data, isLoading, isError, error, refetch } =
    useWorkingCapitalSeries(range)

  if (isLoading) {
    return <ChartSkeleton />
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

  const series = Array.isArray(data)
    ? data
    : (data as { items?: typeof data })?.items ?? []

  return (
    <Card className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-ink-400">
            Working Capital
          </p>
          <h3 className="mt-2 text-lg font-semibold text-ink-900">
            Income vs expenses
          </h3>
        </div>
        <label className="rounded-full border border-ink-100 bg-ink-50 px-4 py-2 text-xs font-semibold text-ink-600">
          <span className="sr-only">Select range</span>
          <select
            value={range}
            onChange={(event) => setRange(event.target.value)}
            className="bg-transparent text-xs font-semibold text-ink-600 outline-none"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
          </select>
        </label>
      </div>
      <div className="flex items-center gap-6 text-xs font-semibold text-ink-500">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary-500" />
          Income
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-sunset-500" />
          Expenses
        </div>
      </div>
      {series.length === 0 ? (
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-ink-100 text-sm text-ink-400">
          No activity yet for this range.
        </div>
      ) : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={series}>
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) =>
                  formatDate(value, "en-US", { month: "short", day: "numeric" })
                }
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={56}
                tickFormatter={(value) =>
                  formatMoney(Number(value), "USD", "en-US", {
                    notation: "compact",
                    maximumFractionDigits: 1,
                  })
                }
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 16,
                  border: "1px solid #e2e8f0",
                  fontSize: 12,
                }}
                formatter={(value) =>
                  formatMoney(typeof value === "number" ? value : Number(value))
                }
                labelFormatter={(label) =>
                  formatDate(label, "en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                }
              />
              <Line
                type="monotone"
                dataKey="income"
                stroke="#84cc16"
                strokeWidth={3}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="#f97316"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  )
}
