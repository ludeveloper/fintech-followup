import type { InputHTMLAttributes } from "react"
import clsx from "clsx"

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export function InputField({
  label,
  error,
  id,
  className,
  ...props
}: InputFieldProps) {
  const messageId = error ? `${id}-error` : undefined

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-ink-700" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className={clsx(
          "w-full rounded-2xl border px-4 py-3 text-sm text-ink-800 outline-none transition focus:border-ink-400 focus:ring-2 focus:ring-ink-200",
          error ? "border-red-400 ring-1 ring-red-200" : "border-ink-200",
          props.disabled && "bg-ink-50 text-ink-400",
          className,
        )}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={messageId}
        {...props}
      />
      {error ? (
        <p className="text-xs font-medium text-red-500" id={messageId}>
          {error}
        </p>
      ) : null}
    </div>
  )
}
