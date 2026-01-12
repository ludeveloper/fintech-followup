import { DashboardLayout } from "../app/layout/DashboardLayout"
import { BalanceSummary } from "../features/dashboard/components/BalanceSummary"
import { RecentTransactionsTable } from "../features/dashboard/components/RecentTransactionsTable"
import { ScheduledTransfers } from "../features/dashboard/components/ScheduledTransfers"
import { StatCards } from "../features/dashboard/components/StatCards"
import { WalletWidget } from "../features/dashboard/components/WalletWidget"
import { WorkingCapitalChart } from "../features/dashboard/components/WorkingCapitalChart"

export function DashboardPage() {
  return (
		<DashboardLayout>
			<div className="space-y-6">
				<StatCards />

				<div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
					<div className="space-y-6">
						<BalanceSummary />
						<WorkingCapitalChart />
					</div>
					<WalletWidget />
				</div>

				<div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
					<RecentTransactionsTable />
					<ScheduledTransfers />
				</div>
			</div>
		</DashboardLayout>
	);
}
