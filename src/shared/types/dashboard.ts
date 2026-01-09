export type OverviewStat = {
  id: string
  label: string
  value: number
  change: number
}

export type WorkingCapitalPoint = {
  date: string
  income: number
  expenses: number
}

export type Wallet = {
  id: string
  name: string
  balance: number
  lastFour: string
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
  vendor: string
  account: string
  status: string
  amount: number
}
