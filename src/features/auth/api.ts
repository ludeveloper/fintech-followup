import { apiPost } from "../../shared/api/apiClient"
import { endpoints } from "../../shared/api/endpoints"

export type AuthResponse = {
  token?: string
}

export type LoginPayload = {
  email: string
  password: string
}

export type RegisterPayload = {
  fullName: string
  email: string
  password: string
}

export function login(payload: LoginPayload) {
  return apiPost<AuthResponse>(endpoints.auth.signIn(), payload)
}

export function register(payload: RegisterPayload) {
  return apiPost<AuthResponse>(endpoints.auth.signUp(), payload)
}
