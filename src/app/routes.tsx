import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom"
import { SignInPage } from "../features/auth/pages/SignIn"
import { SignUpPage } from "../features/auth/pages/SignUp"
import { DashboardPage } from "../features/dashboard/pages/Dashboard"
import { isAuthenticated } from "../shared/utils/auth"

function PublicOnlyRoute() {
  return isAuthenticated() ? <Navigate to="/dashboard" replace /> : <Outlet />
}

function ProtectedRoute() {
  const location = useLocation()
  return isAuthenticated() ? (
    <Outlet />
  ) : (
    <Navigate to="/sign-in" replace state={{ from: location }} />
  )
}

function HomeRedirect() {
  return <Navigate to={isAuthenticated() ? "/dashboard" : "/sign-in"} replace />
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route element={<PublicOnlyRoute />}>
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
