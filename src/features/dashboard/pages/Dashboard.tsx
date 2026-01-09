import { Sidebar } from "../components/Sidebar"
import { TopBar } from "../components/TopBar"
import { StatCard } from "../components/StatCard"
import { WorkingCapitalChart } from "../components/WorkingCapitalChart"
import { WalletCards } from "../components/WalletCards"
import { ScheduledTransfers } from "../components/ScheduledTransfers"
import { RecentTransactions } from "../components/RecentTransactions"

const statCards = [
  {
    label: "Total balance",
    value: "$249,384.00",
    change: "+12.4%",
    intent: "positive" as const,
  },
  {
    label: "Total inflows",
    value: "$128,210.45",
    change: "+8.2%",
    intent: "positive" as const,
  },
  {
    label: "Total outflows",
    value: "$92,433.90",
    change: "-3.1%",
    intent: "negative" as const,
  },
  {
    label: "Net working capital",
    value: "$35,776.55",
    change: "+4.8%",
    intent: "neutral" as const,
  },
]

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-ink-50">
      <div className="grid min-h-screen grid-cols-1 xl:grid-cols-[260px_1fr]">
        <Sidebar />
        <main className="space-y-8 px-6 py-10 lg:px-10">
          <TopBar />
          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {statCards.map((card) => (
              <StatCard key={card.label} {...card} />
            ))}
          </section>
          <section className="grid gap-6 xl:grid-cols-[2.2fr_1fr]">
            <WorkingCapitalChart />
            <WalletCards />
          </section>
          <section className="grid gap-6 xl:grid-cols-[1.2fr_1.8fr]">
            <ScheduledTransfers />
            <RecentTransactions />
          </section>
        </main>
      </div>
    </div>
  )
}
