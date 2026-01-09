import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../providers/AuthProvider"

export function ProtectedRoute() {
  const { token } = useAuth()
  return token ? <Outlet /> : <Navigate to="/auth/sign-in" replace />
}

export function AuthRoute() {
  const { token } = useAuth()
  return token ? <Navigate to="/dashboard" replace /> : <Outlet />
}
