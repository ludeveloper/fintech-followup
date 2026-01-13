import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import { AuthLayout } from "../../app/layout/AuthLayout"
import { AuthForm } from "../../features/auth/components/AuthForm"
import { PasswordInput } from "../../features/auth/components/PasswordInput"
import { Input } from "../../shared/ui/Input"
import { useRegister } from "../../features/auth/hooks"
import { signUpSchema, type SignUpValues } from "../../features/auth/schemas"
import { useAuth } from "../../app/providers/AuthProvider"
import { getErrorMessage, HttpError } from "../../shared/api/httpError"

const passwordRuleMessage =
  "Password must be at least 8 characters and include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character."

export function SignUpPage() {
  const navigate = useNavigate()
  const { token } = useAuth()
  const registerMutation = useRegister()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { fullName: "", email: "", password: "" },
    mode: "onChange",
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      await registerMutation.mutateAsync(values)
      toast.success("Account created. Please sign in.")
      navigate("/auth/sign-in", { replace: true })
    } catch (error) {
      if (error instanceof HttpError && error.status === 409) {
        setError("email", {
          type: "manual",
          message: "User with that email already exists.",
        })
        return
      }

      const password = values.password
      const passwordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(
        password,
      )
      if (!passwordValid) {
        setError("password", { type: "manual", message: passwordRuleMessage })
        return
      }

      const message = getErrorMessage(error)
      toast.error(message, { id: message })
    }
  })

  const isLoading = isSubmitting || registerMutation.isPending

  useEffect(() => {
    if (token) {
      navigate("/dashboard", { replace: true })
    }
  }, [token, navigate])

  return (
    <AuthLayout>
      <AuthForm
        title="Create your account"
        subtitle="Bring your finance team into a single shared workspace."
        submitLabel="Create account"
        googleLabel="Continue with Google"
        footerText="Already have an account?"
        footerLinkLabel="Sign in"
        footerLinkTo="/auth/sign-in"
        isLoading={isLoading}
        onSubmit={onSubmit}
        onGoogleClick={() => toast("Not implemented")}
      >
        <Input
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="Alex Morgan"
          error={errors.fullName?.message}
          {...register("fullName")}
        />
        <Input
          label="Work email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          error={errors.email?.message}
          {...register("email")}
        />
        <PasswordInput
          label="Password"
          autoComplete="new-password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password")}
        />
      </AuthForm>
    </AuthLayout>
  )
}
