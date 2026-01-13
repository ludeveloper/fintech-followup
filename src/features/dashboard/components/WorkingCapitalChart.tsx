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
import type { WorkingCapitalPoint } from "../../../shared/types/dashboard"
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
      <div className="p-6">
        <ErrorState
          message={getErrorMessage(error)}
          onRetry={() => refetch()}
          actionLabel="Try again"
        />
      </div>
    )
  }

  const series: WorkingCapitalPoint[] = data?.series ?? []
  const currency = data?.currency ?? "USD"
  const getBandSize = (width = 0) =>
    series.length > 0 ? width / series.length : 0

  const formatXAxis = (value: unknown) => {
    if (typeof value === "string") {
      return value
    }
    return formatDate(String(value), "en-US", {
      month: "short",
      day: "numeric",
    })
  }

  const yAxisFormatter = (value: number) =>
    new Intl.NumberFormat("en-US", {
      notation: "compact",
      maximumFractionDigits: 0,
    }).format(value)

  return (
    <section className="space-y-6 p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold text-ink-900">
          Working Capital
        </h3>
        <div className="flex items-center gap-6 text-xs font-semibold text-ink-400">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2AA773]" />
            Income
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C7E43B]" />
            Expenses
          </div>
        </div>
        <label className="rounded-2xl border border-ink-100 bg-ink-50 px-4 py-2 text-xs font-semibold text-ink-600">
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
      {series.length === 0 ? (
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-ink-100 text-sm text-ink-400">
          No activity yet for this range.
        </div>
      ) : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={series}>
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tickFormatter={formatXAxis}
                tick={{ fill: "#98A2B3", fontSize: 12 }}
                dy={10}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={56}
                tick={{ fill: "#98A2B3", fontSize: 12 }}
                tickFormatter={(value) => yAxisFormatter(Number(value))}
              />
              <Tooltip
                shared
                cursor={(props) => {
                  const bandSize = getBandSize(props.width)
                  const x = (props.points?.[0]?.x ?? 0) - bandSize / 2
                  return (
                    <rect
                      x={x}
                      y={props.y ?? 0}
                      width={bandSize}
                      height={props.height ?? 0}
                      fill="rgba(148, 163, 184, 0.12)"
                    />
                  )
                }}
                contentStyle={{
                  borderRadius: 16,
                  border: "1px solid #e2e8f0",
                  fontSize: 12,
                }}
                content={(props) => {
                  const { active, payload } = props
                  if (!active || !payload?.length) {
                    return null
                  }
                  const incomeValue = payload.find(
                    (entry) => entry.dataKey === "income",
                  )?.value
                  const expenseValue = payload.find(
                    (entry) => entry.dataKey === "expenses",
                  )?.value
                  if (incomeValue === undefined && expenseValue === undefined) {
                    return null
                  }
                  return (
                    <div className="rounded-2xl bg-white px-4 py-2 text-xs font-semibold text-ink-900 shadow-card">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-[#2AA773]" />
                          <span className="text-ink-400">Income</span>
                          <span className="ml-auto text-ink-900">
                            {formatMoney(Number(incomeValue ?? 0), currency)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-[#C7E43B]" />
                          <span className="text-ink-400">Expenses</span>
                          <span className="ml-auto text-ink-900">
                            {formatMoney(Number(expenseValue ?? 0), currency)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                }}
              />
              <Line
                type="monotone"
                dataKey="income"
                stroke="#2AA773"
                strokeWidth={3}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="#C7E43B"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}
