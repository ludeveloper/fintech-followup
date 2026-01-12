import { apiGet } from "../../shared/api/apiClient"
import { endpoints } from "../../shared/api/endpoints"
import type {
  FinancialSummary,
  ScheduledTransfer,
  Transaction,
  Wallet,
  WorkingCapitalPoint,
} from "../../shared/types/dashboard"

export function getOverview() {
  return apiGet<FinancialSummary>(endpoints.dashboard.summary())
}

type WorkingCapitalApiPoint = {
  month: string
  income: number
  expense: number
  net?: number
}

type WorkingCapitalResponse = {
  period?: string
  currency?: string
  data?: WorkingCapitalApiPoint[]
  summary?: {
    totalIncome?: number
    totalExpense?: number
    netBalance?: number
  }
}

type WorkingCapitalLegacyPoint = {
  label?: string
  date?: string
  income?: number
  expenses?: number
  expense?: number
  net?: number
}

type WorkingCapitalSummary = {
  currency: string
  series: WorkingCapitalPoint[]
}

export async function getWorkingCapital(range = "7d") {
  const response = await apiGet<
    WorkingCapitalResponse | WorkingCapitalLegacyPoint[]
  >(endpoints.dashboard.workingCapital(range))
  if (Array.isArray(response)) {
    const series = response.map((item) => {
      const label =
        typeof item.label === "string"
          ? item.label
          : item.date
            ? String(item.date)
            : ""
      return {
        label,
        income: Number(item.income ?? 0),
        expenses: Number(item.expenses ?? item.expense ?? 0),
        net: item.net,
      }
    })
    return { currency: "USD", series }
  }
  const series = (response.data ?? []).map((item) => ({
    label: item.month,
    income: item.income,
    expenses: item.expense,
    net: item.net,
  }))
  return {
    currency: response.currency ?? "USD",
    series,
  } satisfies WorkingCapitalSummary
}

type WalletResponse = {
  cards?: Wallet[]
}

export async function getWallets() {
  const data = await apiGet<Wallet[] | WalletResponse>(
    endpoints.dashboard.wallets(),
  )
  if (Array.isArray(data)) {
    return data
  }
  return data.cards ?? []
}

export function getScheduledTransfers() {
  return apiGet<ScheduledTransfer[]>(endpoints.dashboard.scheduledTransfers())
}

export function getRecentTransactions() {
  return apiGet<Transaction[]>(endpoints.dashboard.recentTransactions())
}
