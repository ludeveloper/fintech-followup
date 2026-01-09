const wallets = [
  {
    name: "Operating wallet",
    balance: "$84,302.12",
    number: "**** 4208",
    accent: "from-jade-500/30 via-jade-500/10 to-transparent",
  },
  {
    name: "Tax reserve",
    balance: "$19,445.78",
    number: "**** 1109",
    accent: "from-sunset-500/30 via-sunset-500/10 to-transparent",
  },
  {
    name: "Payroll",
    balance: "$42,930.55",
    number: "**** 7714",
    accent: "from-ink-500/30 via-ink-500/10 to-transparent",
  },
]

export function WalletCards() {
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
        {wallets.map((wallet) => (
          <div
            key={wallet.name}
            className="relative overflow-hidden rounded-2xl border border-ink-100 bg-gradient-to-br p-4 shadow-sm"
          >
            <div
              className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${wallet.accent}`}
            />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.3em] text-ink-400">
                {wallet.name}
              </p>
              <p className="mt-4 text-xl font-semibold text-ink-900">
                {wallet.balance}
              </p>
              <p className="mt-2 text-xs text-ink-400">{wallet.number}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
