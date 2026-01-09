type StatCardProps = {
  label: string
  value: string
  change: string
  intent?: "positive" | "negative" | "neutral"
}

const intentStyles = {
  positive: "bg-jade-100 text-jade-700",
  negative: "bg-sunset-100 text-sunset-700",
  neutral: "bg-ink-100 text-ink-600",
}

export function StatCard({
  label,
  value,
  change,
  intent = "neutral",
}: StatCardProps) {
  return (
    <div className="rounded-3xl border border-ink-100 bg-white p-5 shadow-card">
      <div className="flex items-start justify-between">
        <p className="text-sm font-semibold text-ink-500">{label}</p>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${intentStyles[intent]}`}
        >
          {change}
        </span>
      </div>
      <p className="mt-4 font-display text-2xl text-ink-900">{value}</p>
      <p className="mt-2 text-xs text-ink-400">Compared to last week</p>
    </div>
  )
}
