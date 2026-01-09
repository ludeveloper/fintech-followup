import { ErrorState } from "../../../shared/ui/ErrorState"
import { Card } from "../../../shared/ui/Card"
import { getErrorMessage } from "../../../shared/api/httpError"
import { formatMoney } from "../../../shared/utils/formatMoney"
import { useWallets } from "../hooks"
import { WalletSkeleton } from "./skeletons"

export function WalletWidget() {
  const { data, isLoading, isError, error, refetch } = useWallets()

  if (isLoading) {
    return <WalletSkeleton />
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

  const wallets = data ?? []
  const primary = wallets[0]
  const secondary = wallets[1]

  return (
    <Card className="space-y-5 overflow-hidden">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink-900">My wallets</h3>
        <button
          type="button"
          className="text-xs font-semibold text-ink-500 hover:text-ink-700"
        >
          View all
        </button>
      </div>

      <div className="relative h-48">
        <div className="absolute left-0 top-0 h-40 w-full rounded-card border border-ink-100 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-700 p-5 text-white shadow-card">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">
            {primary?.name ?? "Corporate"}
          </p>
          <p className="mt-8 text-2xl font-semibold">
            {primary ? formatMoney(primary.balance) : formatMoney(0)}
          </p>
          <p className="mt-3 text-xs text-white/70">
            **** {primary?.lastFour ?? "0000"}
          </p>
        </div>
        <div className="absolute left-6 top-16 h-40 w-[calc(100%-1.5rem)] rounded-card border border-ink-100 bg-gradient-to-br from-primary-400 via-primary-300 to-primary-200 p-5 text-ink-900 shadow-card">
          <p className="text-xs uppercase tracking-[0.3em] text-ink-700">
            {secondary?.name ?? "Savings"}
          </p>
          <p className="mt-8 text-2xl font-semibold">
            {secondary ? formatMoney(secondary.balance) : formatMoney(0)}
          </p>
          <p className="mt-3 text-xs text-ink-600">
            **** {secondary?.lastFour ?? "0000"}
          </p>
        </div>
      </div>
    </Card>
  )
}
