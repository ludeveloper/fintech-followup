export type OverviewStat = {
  id: string
  label: string
  value: number
  change: number
}

export type FinancialSummary = {
  totalBalance?: {
    amount?: number
    currency?: string
    change?: {
      percentage?: number
      trend?: string
    }
  }
  totalExpense?: {
    amount?: number
    currency?: string
    change?: {
      percentage?: number
      trend?: string
    }
  }
  totalSavings?: {
    amount?: number
    currency?: string
    change?: {
      percentage?: number
      trend?: string
    }
  }
  lastUpdated?: string
}

export type WorkingCapitalPoint = {
  label: string
  income: number
  expenses: number
  net?: number
}

export type Wallet = {
  id: string
  name: string
  type: string
  cardNumber: string
  bank: string
  network: string
  expiryMonth: number
  expiryYear: number
  color: string
  isDefault: boolean
}

export type ScheduledTransfer = {
  id: string
  name: string
  date: string
  amount: number
  status: string
}

export type Transaction = {
  id: string
  date: string
  amount: number
  vendor?: string
  account?: string
  status?: string
  name?: string
  business?: string
  image?: string
  type?: string
  currency?: string
}
