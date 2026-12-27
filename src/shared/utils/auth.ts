import { isApprovedForExternalProcessing } from "../api/processingGate"
import { STORAGE_KEYS } from "../constants/storageKeys"

export function getAuthToken() {
  if (!isApprovedForExternalProcessing() || typeof window === "undefined") return null
  return localStorage.getItem(STORAGE_KEYS.authToken)
}

export function setAuthToken(token: string) {
  if (!isApprovedForExternalProcessing()) return
  localStorage.setItem(STORAGE_KEYS.authToken, token)
}

export function clearAuthToken() {
  localStorage.removeItem(STORAGE_KEYS.authToken)
}

export function isAuthenticated() {
  return Boolean(getAuthToken())
}
