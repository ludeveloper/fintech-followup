export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "https://case.nodelabs.dev/api"

export const endpoints = {
  auth: {
    signIn: () => "/auth/sign-in",
    signUp: () => "/auth/sign-up",
    signOut: () => "/auth/logout",
    profile: () => "/auth/me",
  },
  dashboard: {
    overview: () => "/dashboard/overview",
    workingCapital: (range?: string) =>
      range
        ? `/dashboard/working-capital?range=${range}`
        : "/dashboard/working-capital",
    wallets: () => "/dashboard/wallets",
    transfers: () => "/dashboard/transfers",
    transactions: () => "/dashboard/transactions",
  },
} as const
