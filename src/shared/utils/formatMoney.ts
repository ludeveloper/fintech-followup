const CURRENCY_SYMBOLS: Record<string, string> = {
  TRY: "₺",
}

export function formatMoney(
  amount: number,
  currency = "USD",
  locale = "en-US",
  options: Intl.NumberFormatOptions = {},
) {
  const symbol = CURRENCY_SYMBOLS[currency]
  if (symbol) {
    const formatted = new Intl.NumberFormat(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      ...options,
    }).format(amount)
    return `${symbol}${formatted}`
  }

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
    ...options,
  }).format(amount)
}

export function getCurrencySymbol(currency = "USD") {
  return CURRENCY_SYMBOLS[currency] ?? null
}
