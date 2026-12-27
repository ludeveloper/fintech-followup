import { isApprovedForExternalProcessing } from "../../shared/api/processingGate"
import type { ReactNode } from "react"
import { createContext, useContext, useEffect, useMemo, useReducer } from "react"
import { STORAGE_KEYS } from "../../shared/constants/storageKeys"
import { setUnauthorizedHandler } from "../../shared/api/apiClient"

type AuthState = {
  token: string | null
  user: StoredUser | null
}

type AuthAction =
  | { type: "LOGIN"; payload: { token: string; user: StoredUser | null } }
  | { type: "LOGOUT" }

type AuthContextValue = AuthState & {
  login: (token: string, user?: StoredUser | null) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

type StoredUser = {
  fullName: string
  avatarUrl?: string | null
}

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN":
      return { token: action.payload.token, user: action.payload.user }
    case "LOGOUT":
      return { token: null, user: null }
    default:
      return state
  }
}

function initAuthState(): AuthState {
  if (!isApprovedForExternalProcessing() || typeof window === "undefined") {
    return { token: null, user: null }
  }
  const token = localStorage.getItem(STORAGE_KEYS.authToken)
  const userRaw = localStorage.getItem(STORAGE_KEYS.authUser)
  let user: StoredUser | null = null
  if (userRaw) {
    try {
      user = JSON.parse(userRaw) as StoredUser
    } catch {
      user = null
    }
  }
  return { token, user }
}

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuthState)

  useEffect(() => {
    setUnauthorizedHandler(() => dispatch({ type: "LOGOUT" }))
    return () => setUnauthorizedHandler(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      token: state.token,
      user: state.user,
      login: (token: string, user?: StoredUser | null) => {
        if (!isApprovedForExternalProcessing()) return
        localStorage.setItem(STORAGE_KEYS.authToken, token)
        if (user) {
          localStorage.setItem(STORAGE_KEYS.authUser, JSON.stringify(user))
        }
        dispatch({ type: "LOGIN", payload: { token, user: user ?? null } })
      },
      logout: () => {
        localStorage.removeItem(STORAGE_KEYS.authToken)
        localStorage.removeItem(STORAGE_KEYS.authUser)
        dispatch({ type: "LOGOUT" })
      },
    }),
    [state.token, state.user],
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
