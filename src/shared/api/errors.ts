export type NormalizedApiError = {
  message: string
  status?: number
  code?: string
}

export class ApiError extends Error {
  status?: number
  code?: string

  constructor(payload: NormalizedApiError) {
    super(payload.message)
    this.name = "ApiError"
    this.status = payload.status
    this.code = payload.code
  }
}

export function normalizeApiError(
  payload: unknown,
  status?: number,
): NormalizedApiError {
  if (payload && typeof payload === "object") {
    const record = payload as Record<string, unknown>
    const message =
      (record.message as string) ||
      (record.error as string) ||
      "Something went wrong."
    const code = record.code as string | undefined
    return { message, status, code }
  }

  if (typeof payload === "string") {
    return { message: payload, status }
  }

  return { message: "Something went wrong.", status }
}

export function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    return error.message
  }
  if (error instanceof Error) {
    return error.message
  }
  return "Something went wrong."
}
