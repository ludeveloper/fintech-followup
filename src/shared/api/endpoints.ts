export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "https://case.nodelabs.dev/api"

export const endpoints = {
	auth: {
		login: () => `${API_BASE_URL}/users/login`,
		register: () => `${API_BASE_URL}/users/register`,
		logout: () => `${API_BASE_URL}/users/logout`,
		refreshToken: () => `${API_BASE_URL}/users/refresh-token`,
		profile: () => `${API_BASE_URL}/users/profile`,
	},
	dashboard: {
		summary: () => `${API_BASE_URL}/financial/summary`,
		workingCapital: (range?: string) =>
			range
				? `${API_BASE_URL}/financial/working-capital?range=${range}`
				: `${API_BASE_URL}/financial/working-capital`,
		wallets: () => `${API_BASE_URL}/financial/wallet`,
		recentTransactions: () => `${API_BASE_URL}/financial/transactions/recent`,
		scheduledTransfers: () => `${API_BASE_URL}/financial/transfers/scheduled`,
	},
} as const;
