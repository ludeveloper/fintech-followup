import { Card } from "../../../shared/ui/Card"
import { Skeleton } from "../../../shared/ui/Skeleton"

export function StatCardsSkeleton() {
  return (
    <section className="grid gap-4 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <Card key={`stat-skeleton-${index}`} className="space-y-4">
          <Skeleton className="h-3 w-24" />
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-28" />
            <Skeleton className="h-6 w-16" />
          </div>
          <Skeleton className="h-3 w-32" />
        </Card>
      ))}
    </section>
  )
}

export function ChartSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="h-3 w-24" />
          <Skeleton className="mt-3 h-4 w-40" />
        </div>
        <Skeleton className="h-8 w-28" />
      </div>
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-64 w-full" />
    </div>
  )
}

export function WalletSkeleton() {
  return (
    <div className="space-y-5 p-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-3 w-16" />
      </div>
      <Skeleton className="h-40 w-full" />
    </div>
  )
}

export function ListSkeleton() {
  return (
    <div className="space-y-5 p-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-16" />
      </div>
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={`list-skeleton-${index}`} className="h-16 w-full" />
        ))}
      </div>
    </div>
  )
}

export function TableSkeleton() {
  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-16" />
      </div>
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={`table-skeleton-${index}`} className="h-10 w-full" />
        ))}
      </div>
    </div>
  )
}
