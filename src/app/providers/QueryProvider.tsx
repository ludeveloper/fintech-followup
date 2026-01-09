import type { ReactNode } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { getErrorMessage } from "../../shared/api/httpError"

const handleError = (error: unknown) => {
  toast.error(getErrorMessage(error))
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
      onError: handleError,
    },
    mutations: {
      retry: 0,
      onError: handleError,
    },
  },
})

type QueryProviderProps = {
  children: ReactNode
}

export function QueryProvider({ children }: QueryProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}
