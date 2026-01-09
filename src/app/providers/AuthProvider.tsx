import type { ReactNode } from "react"
import { createContext, useContext, useEffect, useMemo, useReducer } from "react"
import { STORAGE_KEYS } from "../../shared/constants/storageKeys"
import { setUnauthorizedHandler } from "../../shared/api/apiClient"

type AuthState = {
  token: string | null
}

type AuthAction =
  | { type: "LOGIN"; payload: string }
  | { type: "LOGOUT" }

type AuthContextValue = AuthState & {
  login: (token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN":
      return { token: action.payload }
    case "LOGOUT":
      return { token: null }
    default:
      return state
  }
}

function initAuthState(): AuthState {
  if (typeof window === "undefined") {
    return { token: null }
  }
  return { token: localStorage.getItem(STORAGE_KEYS.authToken) }
}

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuthState)

  useEffect(() => {
    if (state.token) {
      localStorage.setItem(STORAGE_KEYS.authToken, state.token)
    } else {
      localStorage.removeItem(STORAGE_KEYS.authToken)
    }
  }, [state.token])

  useEffect(() => {
    setUnauthorizedHandler(() => dispatch({ type: "LOGOUT" }))
    return () => setUnauthorizedHandler(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      token: state.token,
      login: (token: string) => dispatch({ type: "LOGIN", payload: token }),
      logout: () => dispatch({ type: "LOGOUT" }),
    }),
    [state.token],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
