import { getAuthToken } from "../utils/auth"
import { ApiError, normalizeApiError } from "./errors"

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "https://case.nodelabs.dev/api"

function isApprovedForExternalProcessing(): boolean { return false }

type ApiEnvelope<T> = {
  success?: boolean
  data?: T
  message?: string
  error?: string
  code?: string
}

async function parseJson(response: Response) {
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

async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  // Protect legacy auth callers as well as the primary API client.
  if (!isApprovedForExternalProcessing()) {
    throw new Error("Portfolio demo: external API processing is paused")
  }
  const token = getAuthToken()
  const headers = new Headers(options.headers)

  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json")
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  })
  const payload = await parseJson(response)

  if (!response.ok) {
    throw new ApiError(normalizeApiError(payload, response.status))
  }

  if (payload && typeof payload === "object" && "success" in payload) {
    const envelope = payload as ApiEnvelope<T>
    if (envelope.success === false) {
      throw new ApiError(normalizeApiError(payload, response.status))
    }
    return (envelope.data ?? (payload as T)) as T
  }

  return payload as T
}

export function apiGet<T>(path: string, options?: RequestInit) {
  return apiRequest<T>(path, { ...options, method: "GET" })
}

export function apiPost<T>(path: string, body?: unknown, options?: RequestInit) {
  return apiRequest<T>(path, {
    ...options,
    method: "POST",
    body: body instanceof FormData ? body : JSON.stringify(body ?? {}),
  })
}
