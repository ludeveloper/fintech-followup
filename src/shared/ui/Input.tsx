import type { InputHTMLAttributes, ReactNode } from "react"
import { forwardRef, useId } from "react"
import { cn } from "../utils/cn"

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      id,
      name,
      leftIcon,
      rightIcon,
      fullWidth = true,
      className,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId()
    const inputId = id ?? `${name ?? "field"}-${generatedId}`
    const messageId = error ? `${inputId}-error` : undefined

    return (
      <div className={cn("space-y-2", fullWidth && "w-full")}>
        {label ? (
          <label
            className="text-sm font-semibold text-ink-900"
            htmlFor={inputId}
          >
            {label}
          </label>
        ) : null}
        <div className="relative">
          {leftIcon ? (
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400">
              {leftIcon}
            </span>
          ) : null}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "w-full rounded-2xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-ink-300 focus:ring-2 focus:ring-ink-100",
              leftIcon && "pl-10",
              rightIcon && "pr-10",
              error ? "border-red-400 ring-1 ring-red-200" : "border-ink-200",
              props.disabled && "bg-ink-50 text-ink-400",
              className,
            )}
            aria-invalid={Boolean(error)}
            aria-describedby={messageId}
            name={name}
            {...props}
          />
          {rightIcon ? (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400">
              {rightIcon}
            </span>
          ) : null}
        </div>
        {error ? (
          <p className="text-xs font-medium text-red-500" id={messageId}>
            {error}
          </p>
        ) : null}
      </div>
    )
  },
)

Input.displayName = "Input"
