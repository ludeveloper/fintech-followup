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

export function getWallets() {
  return apiGet<Wallet[]>(endpoints.dashboard.wallets())
}

export function getScheduledTransfers() {
  return apiGet<ScheduledTransfer[]>(endpoints.dashboard.scheduledTransfers())
}

export function getRecentTransactions() {
  return apiGet<Transaction[]>(endpoints.dashboard.recentTransactions())
}
