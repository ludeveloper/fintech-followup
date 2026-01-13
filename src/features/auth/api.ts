import { apiPost } from "../../shared/api/apiClient"
import { endpoints } from "../../shared/api/endpoints"

export type AuthUser = {
  id: string
  fullName: string
  email: string
  role: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  lastLoginAt?: string
  lastLoginIP?: string
}

export type AuthResponse = {
  accessToken: string
  user: AuthUser
}

export type RegisterResponse = {
  id: string
  fullName: string
  email: string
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
  return apiPost<AuthResponse>(endpoints.auth.login(), payload)
}

export function register(payload: RegisterPayload) {
  return apiPost<RegisterResponse>(endpoints.auth.register(), payload)
}
