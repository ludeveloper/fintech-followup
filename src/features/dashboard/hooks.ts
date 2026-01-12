import { useQuery } from "@tanstack/react-query"
import { useAuth } from "../../app/providers/AuthProvider"
import {
  getOverview,
  getRecentTransactions,
  getScheduledTransfers,
  getWallets,
  getWorkingCapital,
} from "./api"

export function useDashboardOverview() {
  const { token } = useAuth()
  return useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: getOverview,
    enabled: Boolean(token),
  })
}

export function useWorkingCapitalSeries(range = "7d") {
  const { token } = useAuth()
  return useQuery({
    queryKey: ["dashboard", "working-capital", range],
    queryFn: () => getWorkingCapital(range),
    enabled: Boolean(token),
  })
}

export function useWallets() {
  const { token } = useAuth()
  return useQuery({
    queryKey: ["dashboard", "wallets"],
    queryFn: getWallets,
    enabled: Boolean(token),
  })
}

export function useScheduledTransfers() {
  const { token } = useAuth()
  return useQuery({
    queryKey: ["dashboard", "scheduled-transfers"],
    queryFn: getScheduledTransfers,
    enabled: Boolean(token),
  })
}

export function useRecentTransactions() {
  const { token } = useAuth()
  return useQuery({
    queryKey: ["dashboard", "recent-transactions"],
    queryFn: getRecentTransactions,
    enabled: Boolean(token),
  })
}
