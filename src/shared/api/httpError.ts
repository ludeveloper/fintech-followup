export type HttpErrorPayload = {
  status?: number
  message: string
  details?: unknown
}

export class HttpError extends Error {
  status?: number
  details?: unknown

  constructor(payload: HttpErrorPayload) {
    super(payload.message)
    this.name = "HttpError"
    this.status = payload.status
    this.details = payload.details
  }
}

export function normalizeHttpError(
  payload: unknown,
  status?: number,
): HttpErrorPayload {
  if (payload && typeof payload === "object") {
    const record = payload as Record<string, unknown>
    const message =
      (record.message as string) ||
      (record.error as string) ||
      "Request failed."
    return { status, message, details: payload }
  }

  if (typeof payload === "string") {
    return { status, message: payload }
  }

  return { status, message: "Request failed." }
}

export function getErrorMessage(error: unknown) {
  if (error instanceof HttpError) {
    return error.message
  }
  if (error instanceof Error) {
    return error.message
  }
  return "Request failed."
}
