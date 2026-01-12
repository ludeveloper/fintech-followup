import { apiGet } from "../../../shared/api/client"
import { endpoints } from "../../../shared/api/endpoints"
import type {
	ScheduledTransfer,
	Transaction,
	Wallet,
	WorkingCapitalPoint,
} from '../../../shared/types/dashboard';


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
