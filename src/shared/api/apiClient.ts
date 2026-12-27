import { STORAGE_KEYS } from "../constants/storageKeys"
import { API_BASE_URL } from "./endpoints"
import { HttpError, normalizeHttpError } from "./httpError"

type ApiResponseEnvelope<T> = {
  success?: boolean
  data?: T
  message?: string
  error?: string
}

function isApprovedForExternalProcessing(): boolean { return false }

let unauthorizedHandler: (() => void) | null = null

export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler
}

function getStoredToken() {
  if (typeof window === "undefined") {
    return null
  }
  return localStorage.getItem(STORAGE_KEYS.authToken)
}

async function parsePayload(response: Response) {
  const text = await response.text()
  if (!text) {
    return null
  }
  try {
    return JSON.parse(text) as unknown
  } catch {
    return text
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  // External case backend's operator, processor terms and retention are unverified.
  // Do not activate real credential or account processing until reviewed in a follow-up PR.
  if (!isApprovedForExternalProcessing()) {
    throw new Error("Portfolio demo: external API processing is paused")
  }
  const token = getStoredToken()
  const headers = new Headers(options.headers)

  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json")
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`)
  }

  const url = path.startsWith("http") ? path : `${API_BASE_URL}${path}`
  const response = await fetch(url, {
    ...options,
    headers,
  })
  const payload = await parsePayload(response)

  if (response.status === 401 && unauthorizedHandler) {
    unauthorizedHandler()
  }

  if (!response.ok) {
    throw new HttpError(normalizeHttpError(payload, response.status))
  }

  if (payload && typeof payload === "object" && "success" in payload) {
    const envelope = payload as ApiResponseEnvelope<T>
    if (envelope.success === false) {
      throw new HttpError(normalizeHttpError(payload, response.status))
    }
    return (envelope.data ?? (payload as T)) as T
  }

  return payload as T
}

export function apiGet<T>(path: string, options?: RequestInit) {
  return request<T>(path, { ...options, method: "GET" })
}

export function apiPost<T>(path: string, body?: unknown, options?: RequestInit) {
  return request<T>(path, {
    ...options,
    method: "POST",
    body: body instanceof FormData ? body : JSON.stringify(body ?? {}),
  })
}
