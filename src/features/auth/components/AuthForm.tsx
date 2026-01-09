import type { FormEventHandler, ReactNode } from "react"
import { Link } from "react-router-dom"
import { Button } from "../../../shared/ui/Button"

type AuthFormProps = {
  title: string
  subtitle: string
  submitLabel: string
  googleLabel: string
  footerText: string
  footerLinkLabel: string
  footerLinkTo: string
  isLoading?: boolean
  onSubmit?: FormEventHandler<HTMLFormElement>
  onGoogleClick?: () => void
  children: ReactNode
}

export function AuthForm({
  title,
  subtitle,
  submitLabel,
  googleLabel,
  footerText,
  footerLinkLabel,
  footerLinkTo,
  isLoading,
  onSubmit,
  onGoogleClick,
  children,
}: AuthFormProps) {
  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.35em] text-ink-400">
          Fintech Followup
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-ink-900">{title}</h1>
        <p className="mt-2 text-sm text-ink-500">{subtitle}</p>
      </header>

      <form className="space-y-5" onSubmit={onSubmit} noValidate>
        <fieldset className="space-y-4" disabled={isLoading}>
          {children}
        </fieldset>
        <Button type="submit" className="w-full" isLoading={isLoading}>
          {submitLabel}
        </Button>
      </form>

      <div className="flex items-center gap-3 text-xs text-ink-400">
        <span className="h-px flex-1 bg-ink-100" />
        Or continue with
        <span className="h-px flex-1 bg-ink-100" />
      </div>

      <Button
        type="button"
        variant="secondary"
        className="w-full"
        onClick={onGoogleClick}
      >
        {googleLabel}
      </Button>

      <p className="text-sm text-ink-500">
        {footerText}{" "}
        <Link
          to={footerLinkTo}
          className="font-semibold text-ink-900 underline-offset-4 hover:underline"
        >
          {footerLinkLabel}
        </Link>
      </p>
    </div>
  )
}
