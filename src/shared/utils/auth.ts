import { STORAGE_KEYS } from "../constants/storageKeys"

export function getAuthToken() {
  return localStorage.getItem(STORAGE_KEYS.authToken)
}

export function setAuthToken(token: string) {
  localStorage.setItem(STORAGE_KEYS.authToken, token)
}

export function clearAuthToken() {
  localStorage.removeItem(STORAGE_KEYS.authToken)
}

export function isAuthenticated() {
  return Boolean(getAuthToken())
}
