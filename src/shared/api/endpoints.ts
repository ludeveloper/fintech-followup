export const endpoints = {
  auth: {
    signIn: "/auth/sign-in",
    signUp: "/auth/sign-up",
    signOut: "/auth/logout",
    profile: "/auth/me",
  },
  dashboard: {
    overview: "/dashboard/overview",
    workingCapital: "/dashboard/working-capital",
    wallets: "/dashboard/wallets",
    transfers: "/dashboard/transfers",
    transactions: "/dashboard/transactions",
  },
} as const
