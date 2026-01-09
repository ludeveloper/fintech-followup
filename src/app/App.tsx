import { AppRoutes } from "./routes"
import { ErrorBoundary } from "../shared/ui/ErrorBoundary"

export function App() {
  return (
    <div className="min-h-screen bg-ink-50 text-ink-900">
      <ErrorBoundary>
        <AppRoutes />
      </ErrorBoundary>
    </div>
  )
}
