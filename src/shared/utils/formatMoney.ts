export function formatMoney(
  amount: number,
  currency = "USD",
  locale = "en-US",
  options: Intl.NumberFormatOptions = {},
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
    ...options,
  }).format(amount)
}
