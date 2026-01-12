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
  vendor: string
  account: string
  status: string
  amount: number
}
