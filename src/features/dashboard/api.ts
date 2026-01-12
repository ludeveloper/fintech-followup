import { apiGet } from "../../shared/api/apiClient"
import { endpoints } from "../../shared/api/endpoints"
import type {
  OverviewStat,
  ScheduledTransfer,
  Transaction,
  Wallet,
  WorkingCapitalPoint,
} from "../../shared/types/dashboard"

export function getOverview() {
  return apiGet<OverviewStat[]>(endpoints.dashboard.summary())
}

export function getWorkingCapital(range = "7d") {
  return apiGet<WorkingCapitalPoint[]>(
    endpoints.dashboard.workingCapital(range),
  )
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
