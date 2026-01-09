import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { Sidebar } from "../components/Sidebar"
import { TopBar } from "../components/TopBar"
import { StatCard } from "../components/StatCard"
import { WorkingCapitalChart } from "../components/WorkingCapitalChart"
import { WalletCards } from "../components/WalletCards"
import { ScheduledTransfers } from "../components/ScheduledTransfers"
import { RecentTransactions } from "../components/RecentTransactions"
import {
  fetchOverviewStats,
  fetchRecentTransactions,
  fetchScheduledTransfers,
  fetchWallets,
  fetchWorkingCapital,
} from "../api/dashboardService"
import { getErrorMessage } from "../../../shared/api/errors"
import { ErrorState } from "../../../shared/ui/ErrorState"
import { Skeleton } from "../../../shared/ui/Skeleton"
import { formatCurrency, formatPercent } from "../../../shared/utils/formatters"

export function DashboardPage() {
  const overviewQuery = useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: fetchOverviewStats,
  })
  const workingCapitalQuery = useQuery({
    queryKey: ["dashboard", "working-capital"],
    queryFn: fetchWorkingCapital,
  })
  const walletsQuery = useQuery({
    queryKey: ["dashboard", "wallets"],
    queryFn: fetchWallets,
  })
  const transfersQuery = useQuery({
    queryKey: ["dashboard", "transfers"],
    queryFn: fetchScheduledTransfers,
  })
  const transactionsQuery = useQuery({
    queryKey: ["dashboard", "transactions"],
    queryFn: fetchRecentTransactions,
  })

  useEffect(() => {
    if (overviewQuery.isError) {
      toast.error(getErrorMessage(overviewQuery.error), {
        id: "overview-error",
      })
    }
  }, [overviewQuery.isError, overviewQuery.error])

  useEffect(() => {
    if (workingCapitalQuery.isError) {
      toast.error(getErrorMessage(workingCapitalQuery.error), {
        id: "working-capital-error",
      })
    }
  }, [workingCapitalQuery.isError, workingCapitalQuery.error])

  useEffect(() => {
    if (walletsQuery.isError) {
      toast.error(getErrorMessage(walletsQuery.error), {
        id: "wallets-error",
      })
    }
  }, [walletsQuery.isError, walletsQuery.error])

  useEffect(() => {
    if (transfersQuery.isError) {
      toast.error(getErrorMessage(transfersQuery.error), {
        id: "transfers-error",
      })
    }
  }, [transfersQuery.isError, transfersQuery.error])

  useEffect(() => {
    if (transactionsQuery.isError) {
      toast.error(getErrorMessage(transactionsQuery.error), {
        id: "transactions-error",
      })
    }
  }, [transactionsQuery.isError, transactionsQuery.error])

  return (
    <div className="min-h-screen bg-ink-50">
      <div className="grid min-h-screen grid-cols-1 xl:grid-cols-[260px_1fr]">
        <Sidebar />
        <main className="space-y-8 px-6 py-10 lg:px-10">
          <TopBar />
          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {overviewQuery.isLoading ? (
              Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={`stat-skeleton-${index}`}
                  className="rounded-3xl border border-ink-100 bg-white p-5 shadow-card"
                >
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="mt-4 h-6 w-32" />
                  <Skeleton className="mt-3 h-3 w-20" />
                </div>
              ))
            ) : overviewQuery.isError ? (
              <div className="md:col-span-2 xl:col-span-4">
                <ErrorState
                  message={getErrorMessage(overviewQuery.error)}
                  onRetry={() => overviewQuery.refetch()}
                />
              </div>
            ) : (
              overviewQuery.data?.map((card) => (
                <StatCard
                  key={card.id}
                  label={card.label}
                  value={formatCurrency(card.value)}
                  change={formatPercent(card.change)}
                  intent={
                    card.change === 0
                      ? "neutral"
                      : card.change > 0
                        ? "positive"
                        : "negative"
                  }
                />
              ))
            )}
          </section>
          <section className="grid gap-6 xl:grid-cols-[2.2fr_1fr]">
            {workingCapitalQuery.isLoading ? (
              <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="mt-4 h-3 w-40" />
                <Skeleton className="mt-6 h-56 w-full" />
              </div>
            ) : workingCapitalQuery.isError ? (
              <ErrorState
                message={getErrorMessage(workingCapitalQuery.error)}
                onRetry={() => workingCapitalQuery.refetch()}
              />
            ) : (
              <WorkingCapitalChart data={workingCapitalQuery.data ?? []} />
            )}
            {walletsQuery.isLoading ? (
              <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-12" />
                </div>
                <div className="mt-6 space-y-4">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <Skeleton key={`wallet-skeleton-${index}`} className="h-20 w-full" />
                  ))}
                </div>
              </div>
            ) : walletsQuery.isError ? (
              <ErrorState
                message={getErrorMessage(walletsQuery.error)}
                onRetry={() => walletsQuery.refetch()}
              />
            ) : (
              <WalletCards wallets={walletsQuery.data ?? []} />
            )}
          </section>
          <section className="grid gap-6 xl:grid-cols-[1.2fr_1.8fr]">
            {transfersQuery.isLoading ? (
              <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <div className="mt-6 space-y-4">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <Skeleton key={`transfer-skeleton-${index}`} className="h-16 w-full" />
                  ))}
                </div>
              </div>
            ) : transfersQuery.isError ? (
              <ErrorState
                message={getErrorMessage(transfersQuery.error)}
                onRetry={() => transfersQuery.refetch()}
              />
            ) : (
              <ScheduledTransfers transfers={transfersQuery.data ?? []} />
            )}
            {transactionsQuery.isLoading ? (
              <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <div className="mt-4 space-y-3">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <Skeleton key={`transaction-skeleton-${index}`} className="h-10 w-full" />
                  ))}
                </div>
              </div>
            ) : transactionsQuery.isError ? (
              <ErrorState
                message={getErrorMessage(transactionsQuery.error)}
                onRetry={() => transactionsQuery.refetch()}
              />
            ) : (
              <RecentTransactions transactions={transactionsQuery.data ?? []} />
            )}
          </section>
        </main>
      </div>
    </div>
  )
}
