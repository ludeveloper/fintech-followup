import type { ButtonHTMLAttributes, ReactNode } from "react"
import { cn } from "../utils/cn"
import { Spinner } from "./Spinner"

type ButtonVariant = "primary" | "secondary" | "ghost"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  isLoading?: boolean
  loading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  icon?: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-500 text-ink-900 hover:bg-primary-400 focus-visible:outline-primary-500",
  secondary:
    "bg-white text-ink-700 ring-1 ring-ink-200 hover:bg-ink-50 focus-visible:outline-ink-600",
  ghost:
    "bg-transparent text-ink-600 hover:bg-ink-50 focus-visible:outline-ink-500",
}

export function Button({
  className,
  variant = "primary",
  isLoading,
  loading,
  disabled,
  leftIcon,
  rightIcon,
  icon,
  children,
  ...props
}: ButtonProps) {
  const resolvedLoading = Boolean(isLoading ?? loading)
  const isDisabled = disabled || resolvedLoading
  const resolvedLeftIcon = leftIcon ?? icon

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
        variantStyles[variant],
        className,
      )}
      disabled={isDisabled}
      aria-busy={resolvedLoading || undefined}
      {...props}
    >
      {resolvedLoading ? (
        <Spinner />
      ) : resolvedLeftIcon ? (
        <span className="inline-flex">{resolvedLeftIcon}</span>
      ) : null}
      <span>{children}</span>
      {!resolvedLoading && rightIcon ? (
        <span className="inline-flex">{rightIcon}</span>
      ) : null}
    </button>
  )
}
