import type { InputHTMLAttributes } from "react"
import { forwardRef, useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { Input } from "../../../shared/ui/Input"

type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: string
  error?: string
}

export const PasswordInput = forwardRef<
  HTMLInputElement,
  PasswordInputProps
>(({ label, error, className, ...props }, ref) => {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <Input
      ref={ref}
      {...props}
      label={label}
      error={error}
      className={className}
      type={isVisible ? "text" : "password"}
      rightIcon={
        <button
          type="button"
          onClick={() => setIsVisible((prev) => !prev)}
          className="rounded-full p-1 text-ink-400 transition hover:text-ink-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-400"
          aria-label={isVisible ? "Hide password" : "Show password"}
        >
          {isVisible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      }
    />
  )
})

PasswordInput.displayName = "PasswordInput"
