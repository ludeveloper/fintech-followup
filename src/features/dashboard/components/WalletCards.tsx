import type { Wallet } from "../../../shared/types/dashboard"
import { formatCurrency } from "../../../shared/utils/formatters"

const accents = [
  "from-jade-500/30 via-jade-500/10 to-transparent",
  "from-sunset-500/30 via-sunset-500/10 to-transparent",
  "from-ink-500/30 via-ink-500/10 to-transparent",
]

type WalletCardsProps = {
  wallets: Wallet[]
}

export function WalletCards({ wallets }: WalletCardsProps) {
  return (
    <section className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink-900">Wallets</h3>
        <button
          type="button"
          className="text-xs font-semibold text-ink-500 hover:text-ink-700"
        >
          View all
        </button>
      </div>
      <div className="mt-6 space-y-4">
        {wallets.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-100 p-6 text-center text-sm text-ink-400">
            No wallets connected yet.
          </div>
        ) : (
          wallets.map((wallet, index) => (
            <div
              key={wallet.id}
              className="relative overflow-hidden rounded-2xl border border-ink-100 bg-gradient-to-br p-4 shadow-sm"
            >
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${
                  accents[index % accents.length]
                }`}
              />
              <div className="relative">
                <p className="text-xs uppercase tracking-[0.3em] text-ink-400">
                  {wallet.name}
                </p>
                <p className="mt-4 text-xl font-semibold text-ink-900">
                  {formatCurrency(wallet.balance)}
                </p>
                <p className="mt-2 text-xs text-ink-400">
                  **** {wallet.lastFour}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}
