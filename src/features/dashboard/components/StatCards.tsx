import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { Card } from "../../../shared/ui/Card"
import { ErrorState } from "../../../shared/ui/ErrorState"
import { formatMoney } from "../../../shared/utils/formatMoney"
import { formatPercent } from "../../../shared/utils/formatters"
import { getErrorMessage } from "../../../shared/api/httpError"
import { useDashboardOverview } from "../hooks"
import { StatCardsSkeleton } from "./skeletons"

export function StatCards() {
  const { data, isLoading, isError, error, refetch } = useDashboardOverview()

  if (isLoading) {
    return <StatCardsSkeleton />
  }

  if (isError) {
    return (
      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-3">
          <ErrorState
            message={getErrorMessage(error)}
            onRetry={() => refetch()}
            actionLabel="Try again"
          />
        </Card>
      </section>
    )
  }

  const stats = Array.isArray(data)
    ? data
    : (data as { stats?: typeof data })?.stats ?? []

  return (
    <section className="grid gap-4 lg:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.id ?? stat.label} className="space-y-4">
          <p className="text-sm font-semibold text-ink-500">{stat.label}</p>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-semibold text-ink-900">
              {formatMoney(stat.value)}
            </p>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                stat.change >= 0
                  ? "bg-primary-100 text-ink-900"
                  : "bg-sunset-100 text-sunset-700"
              }`}
            >
              {stat.change >= 0 ? (
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              ) : (
                <ArrowDownRight className="h-3 w-3" aria-hidden="true" />
              )}
              {formatPercent(stat.change)}
            </span>
          </div>
          <p className="text-xs text-ink-400">Compared to last week</p>
        </Card>
      ))}
    </section>
  )
}
