import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import { AuthLayout } from "../../app/layout/AuthLayout"
import { AuthForm } from "../../features/auth/components/AuthForm"
import { PasswordInput } from "../../features/auth/components/PasswordInput"
import { Input } from "../../shared/ui/Input"
import { useLogin } from "../../features/auth/hooks"
import { signInSchema, type SignInValues } from "../../features/auth/schemas"
import { useAuth } from "../../app/providers/AuthProvider"
import { getErrorMessage } from "../../shared/api/httpError"

export function SignInPage() {
  const navigate = useNavigate()
  const { login, token } = useAuth()
  const loginMutation = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      const response = await loginMutation.mutateAsync(values)
      if (!response.accessToken) {
        throw new Error("Missing access token.")
      }
      login(response.accessToken, {
        fullName: response.user.fullName,
      })
      toast.success("Welcome back.")
      navigate("/dashboard", { replace: true })
    } catch (error) {
      const message = getErrorMessage(error)
      toast.error(message, { id: message })
    }
  })

  const isLoading = isSubmitting || loginMutation.isPending

  useEffect(() => {
    if (token) {
      navigate("/dashboard", { replace: true })
    }
  }, [token, navigate])

  return (
    <AuthLayout>
      <AuthForm
        title="Welcome back"
        subtitle="Sign in to monitor balances, cards, and upcoming transfers."
        submitLabel="Sign in"
        googleLabel="Continue with Google"
        footerText="New to the platform?"
        footerLinkLabel="Create an account"
        footerLinkTo="/auth/sign-up"
        isLoading={isLoading}
        onSubmit={onSubmit}
        onGoogleClick={() => toast("Not implemented")}
      >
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
          autoComplete="current-password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password")}
        />
      </AuthForm>
    </AuthLayout>
  )
}
