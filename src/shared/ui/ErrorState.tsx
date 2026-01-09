import { Button } from "./Button"

type ErrorStateProps = {
  title?: string
  message: string
  onRetry?: () => void
  actionLabel?: string
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
  actionLabel = "Retry",
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-xs text-red-600">{message}</p>
      </div>
      {onRetry ? (
        <Button
          variant="secondary"
          className="h-9 px-4 text-xs"
          onClick={onRetry}
        >
          {actionLabel}
        </Button>
      ) : null}
    </div>
  )
}
