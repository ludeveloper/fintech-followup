import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import "./index.css"
import { AuthProvider } from "./app/providers/AuthProvider"
import { QueryProvider } from "./app/providers/QueryProvider"
import { ToasterProvider } from "./app/providers/ToasterProvider"
import { App } from "./app/App"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryProvider>
      <AuthProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
        <ToasterProvider />
      </AuthProvider>
    </QueryProvider>
  </StrictMode>,
)
