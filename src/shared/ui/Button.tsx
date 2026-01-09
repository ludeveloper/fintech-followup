import type { ButtonHTMLAttributes, ReactNode } from "react"
import clsx from "clsx"
import { Spinner } from "./Spinner"

type ButtonVariant = "primary" | "secondary" | "ghost"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  loading?: boolean
  icon?: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-ink-900 text-white hover:bg-ink-800 focus-visible:outline-ink-900",
  secondary:
    "bg-white text-ink-700 ring-1 ring-ink-200 hover:bg-ink-50 focus-visible:outline-ink-600",
  ghost:
    "bg-transparent text-ink-600 hover:bg-ink-50 focus-visible:outline-ink-500",
}

export function Button({
  className,
  variant = "primary",
  loading,
  disabled,
  icon,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
        variantStyles[variant],
        className,
      )}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <Spinner /> : icon}
      <span>{children}</span>
    </button>
  )
}
