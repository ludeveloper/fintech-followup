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
import { getErrorMessage } from "../../shared/api/httpError"

export function SignUpPage() {
  const navigate = useNavigate()
  const { login, token } = useAuth()
  const registerMutation = useRegister()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { fullName: "", email: "", password: "" },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      const response = await registerMutation.mutateAsync(values)
      if (!response.accessToken) {
        throw new Error("Missing access token.")
      }
      login(response.accessToken, {
        fullName: response.user.fullName,
      })
      toast.success("Account created.")
      navigate("/dashboard", { replace: true })
    } catch (error) {
      toast.error(getErrorMessage(error))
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
