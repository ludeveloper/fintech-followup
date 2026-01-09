import { ErrorBoundary } from "./error/ErrorBoundary"
import { AppRouter } from "./routes/AppRouter"

export function App() {
  return (
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  )
}
