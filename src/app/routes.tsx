import { Route, Routes } from "react-router-dom"

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="*"
        element={
          <div className="flex min-h-screen items-center justify-center bg-ink-50">
            <div className="max-w-md rounded-3xl bg-white p-10 text-center shadow-soft-lg">
              <p className="text-sm uppercase tracking-[0.3em] text-ink-400">
                Fintech Followup
              </p>
              <h1 className="mt-4 font-display text-3xl text-ink-900">
                Dashboard in progress
              </h1>
              <p className="mt-3 text-sm text-ink-500">
                This space will soon host the sign in, sign up, and dashboard
                screens.
              </p>
            </div>
          </div>
        }
      />
    </Routes>
  )
}
