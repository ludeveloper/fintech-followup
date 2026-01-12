import { apiGet } from "../../../shared/api/client"
import { endpoints } from "../../../shared/api/endpoints"
import type {
  OverviewStat,
  ScheduledTransfer,
  Transaction,
  Wallet,
  WorkingCapitalPoint,
} from "../../../shared/types/dashboard"

export function fetchOverviewStats() {
  return apiGet<OverviewStat[]>(endpoints.dashboard.summary())
}

export function fetchWorkingCapital() {
  return apiGet<WorkingCapitalPoint[]>(endpoints.dashboard.workingCapital())
}

export function fetchWallets() {
  return apiGet<Wallet[]>(endpoints.dashboard.wallets())
}

export function fetchScheduledTransfers() {
  return apiGet<ScheduledTransfer[]>(endpoints.dashboard.scheduledTransfers())
}

export function fetchRecentTransactions() {
  return apiGet<Transaction[]>(endpoints.dashboard.recentTransactions())
}
