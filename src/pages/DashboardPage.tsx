import { Suspense, lazy } from "react"
import { DashboardLayout } from "../app/layout/DashboardLayout"
import { BalanceSummary } from "../features/dashboard/components/BalanceSummary"
import { RecentTransactionsTable } from "../features/dashboard/components/RecentTransactionsTable"
import { ScheduledTransfers } from "../features/dashboard/components/ScheduledTransfers"
import { StatCards } from "../features/dashboard/components/StatCards"
import { WalletWidget } from "../features/dashboard/components/WalletWidget"
import { ChartSkeleton } from "../features/dashboard/components/skeletons"

const WorkingCapitalChart = lazy(() =>
  import("../features/dashboard/components/WorkingCapitalChart").then(
    (module) => ({
      default: module.WorkingCapitalChart,
    }),
  ),
)

export function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <StatCards />

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <BalanceSummary />
            <Suspense fallback={<ChartSkeleton />}>
              <WorkingCapitalChart />
            </Suspense>
          </div>
          <WalletWidget />
        </div>

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <RecentTransactionsTable />
          <ScheduledTransfers />
        </div>
      </div>
    </DashboardLayout>
  )
}
