import { Navigate, Route, Routes } from "react-router-dom"
import { DashboardPage } from "../../pages/DashboardPage"
import { SignInPage } from "../../pages/auth/SignInPage"
import { SignUpPage } from "../../pages/auth/SignUpPage"
import { AuthRoute, ProtectedRoute } from "./guards"

export function AppRouter() {
  return (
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
  )
}
