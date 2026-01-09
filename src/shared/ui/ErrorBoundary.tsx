import type { ReactNode } from "react"
import { Component } from "react"
import { Button } from "./Button"

type ErrorBoundaryProps = {
  children: ReactNode
}

type ErrorBoundaryState = {
  hasError: boolean
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleReload = () => {
    window.location.assign("/")
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-ink-50 px-6">
          <div className="max-w-md rounded-3xl border border-ink-100 bg-white p-8 text-center shadow-card">
            <p className="text-xs uppercase tracking-[0.3em] text-ink-400">
              Something broke
            </p>
            <h1 className="mt-4 font-display text-2xl text-ink-900">
              We lost this screen.
            </h1>
            <p className="mt-3 text-sm text-ink-500">
              Try reloading the dashboard or return to the sign in screen.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button onClick={this.handleReload}>Reload</Button>
              <Button
                variant="secondary"
                onClick={() => window.location.assign("/sign-in")}
              >
                Go to sign in
              </Button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
