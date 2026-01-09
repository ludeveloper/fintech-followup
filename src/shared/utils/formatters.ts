import { formatDate as formatBaseDate } from "./formatDate"
import { formatMoney } from "./formatMoney"

const percentFormatter = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
  signDisplay: "always",
})

export function formatCurrency(value: number) {
  return formatMoney(value)
}

export function formatCompactCurrency(value: number) {
  return formatMoney(value, "USD", "en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  })
}

export function formatDate(value: string) {
  return formatBaseDate(value)
}

export function formatShortDate(value: string) {
  return formatBaseDate(value, "en-US", {
    month: "short",
    day: "numeric",
  })
}

export function formatPercent(value: number) {
  const normalized = Math.abs(value) > 1 ? value / 100 : value
  return percentFormatter.format(normalized)
}
