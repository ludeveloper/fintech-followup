import { Suspense, lazy } from "react"
import { Navigate, Route, Routes } from "react-router-dom"
import { Spinner } from "../../shared/ui/Spinner"
import { AuthRoute, ProtectedRoute } from "./guards"

const DashboardPage = lazy(() =>
  import("../../pages/DashboardPage").then((module) => ({
    default: module.DashboardPage,
  })),
)
const SignInPage = lazy(() =>
  import("../../pages/auth/SignInPage").then((module) => ({
    default: module.SignInPage,
  })),
)
const SignUpPage = lazy(() =>
  import("../../pages/auth/SignUpPage").then((module) => ({
    default: module.SignUpPage,
  })),
)

export function AppRouter() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-ink-500">
          <Spinner />
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Navigate to="/auth/sign-in" replace />} />
        <Route element={<AuthRoute />}>
          <Route path="/auth/sign-in" element={<SignInPage />} />
          <Route path="/auth/sign-up" element={<SignUpPage />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/auth/sign-in" replace />} />
      </Routes>
    </Suspense>
  )
}
