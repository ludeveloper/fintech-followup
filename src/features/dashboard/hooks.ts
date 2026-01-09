import { useQuery } from "@tanstack/react-query"
import {
  getOverview,
  getRecentTransactions,
  getScheduledTransfers,
  getWallets,
  getWorkingCapital,
} from "./api"

export function useDashboardOverview() {
  return useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: getOverview,
  })
}

export function useWorkingCapitalSeries(range = "7d") {
  return useQuery({
    queryKey: ["dashboard", "working-capital", range],
    queryFn: () => getWorkingCapital(range),
  })
}

export function useWallets() {
  return useQuery({
    queryKey: ["dashboard", "wallets"],
    queryFn: getWallets,
  })
}

export function useScheduledTransfers() {
  return useQuery({
    queryKey: ["dashboard", "scheduled-transfers"],
    queryFn: getScheduledTransfers,
  })
}

export function useRecentTransactions() {
  return useQuery({
    queryKey: ["dashboard", "recent-transactions"],
    queryFn: getRecentTransactions,
  })
}
