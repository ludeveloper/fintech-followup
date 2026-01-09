import type { ReactNode } from "react"
import { Component } from "react"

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
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-surface px-6">
          <div className="w-full max-w-md rounded-card bg-white p-8 text-center shadow-card">
            <p className="text-xs uppercase tracking-[0.3em] text-ink-400">
              Something went wrong
            </p>
            <h1 className="mt-4 text-2xl font-semibold text-ink-900">
              We hit a snag.
            </h1>
            <p className="mt-3 text-sm text-ink-500">
              Please reload the page. If the issue persists, contact support.
            </p>
            <button
              type="button"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-primary-500 px-6 py-2 text-sm font-semibold text-ink-900 transition hover:bg-primary-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
              onClick={this.handleReload}
            >
              Reload
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
