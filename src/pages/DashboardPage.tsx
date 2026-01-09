export function DashboardPage() {
import { DashboardLayout } from "../app/layout/DashboardLayout"
import { RecentTransactionsTable } from "../features/dashboard/components/RecentTransactionsTable"
import { ScheduledTransfers } from "../features/dashboard/components/ScheduledTransfers"
import { StatCards } from "../features/dashboard/components/StatCards"
import { WalletWidget } from "../features/dashboard/components/WalletWidget"
import { WorkingCapitalChart } from "../features/dashboard/components/WorkingCapitalChart"

export function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-ink-400">
            Overview
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-ink-900">
            Good afternoon, Alex
          </h1>
          <p className="mt-2 text-sm text-ink-500">
            Here is a quick snapshot of today&apos;s cash position.
          </p>
        </div>

        <StatCards />

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <WorkingCapitalChart />
          <WalletWidget />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1.8fr]">
          <ScheduledTransfers />
          <RecentTransactionsTable />
        </div>
      </div>
    </DashboardLayout>
  )
}
