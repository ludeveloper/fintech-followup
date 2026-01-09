type DateInput = string | number | Date

const defaultOptions: Intl.DateTimeFormatOptions = {
  month: "short",
  day: "2-digit",
  year: "numeric",
}

export function formatDate(
  value: DateInput,
  locale = "en-US",
  options: Intl.DateTimeFormatOptions = defaultOptions,
) {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) {
    return ""
  }
  return new Intl.DateTimeFormat(locale, options).format(date)
}
