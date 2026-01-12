import { apiPost } from "../../../shared/api/client"
import { endpoints } from "../../../shared/api/endpoints"
import type {
  AuthTokenResponse,
  SignInPayload,
  SignUpPayload,
} from "../../../shared/types/auth"

export function signInWithEmail(payload: SignInPayload) {
  return apiPost<AuthTokenResponse>(endpoints.auth.login(), payload)
}

export function signUpWithEmail(payload: SignUpPayload) {
  return apiPost<AuthTokenResponse>(endpoints.auth.register(), payload)
}
