import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import toast from "react-hot-toast"
import { useMutation } from "@tanstack/react-query"
import { AuthLayout } from "../components/AuthLayout"
import { InputField } from "../../../shared/ui/InputField"
import { Button } from "../../../shared/ui/Button"
import { signInWithEmail } from "../api/authService"
import { setAuthToken } from "../../../shared/utils/auth"
import { getErrorMessage } from "../../../shared/api/errors"

const signInSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
})

type SignInValues = z.infer<typeof signInSchema>

export function SignInPage() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })
  const signInMutation = useMutation({
    mutationFn: signInWithEmail,
  })

  const onSubmit = async (values: SignInValues) => {
    try {
      const response = await signInMutation.mutateAsync(values)
      setAuthToken(response.accessToken)
      toast.success("Welcome back.")
      navigate("/dashboard", { replace: true })
    } catch (error) {
      const message = getErrorMessage(error)
      toast.error(message, { id: message })
    }
  }
  const isWorking = isSubmitting || signInMutation.isPending

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to review balances, scheduled transfers, and revenue trends."
      footerLabel="New to the platform?"
      footerAction="Create an account"
      footerTo="/sign-up"
    >
      <form
        className="space-y-5"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <fieldset className="space-y-4" disabled={isWorking}>
          <InputField
            id="email"
            label="Work email"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            placeholder="you@company.com"
            {...register("email")}
          />
          <InputField
            id="password"
            label="Password"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            placeholder="••••••••"
            {...register("password")}
          />
        </fieldset>
        <Button className="w-full" type="submit" loading={isWorking}>
          Sign in
        </Button>
      </form>
      <div className="my-6 flex items-center gap-3 text-xs text-ink-400">
        <span className="h-px flex-1 bg-ink-100" />
        Or continue with
        <span className="h-px flex-1 bg-ink-100" />
      </div>
      <Button
        className="w-full"
        variant="secondary"
        type="button"
        icon={
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink-100 text-xs font-bold text-ink-700">
            G
          </span>
        }
        onClick={() => toast("Not implemented")}
      >
        Sign in with Google
      </Button>
      <div className="mt-6 flex items-center justify-between text-xs text-ink-400">
        <span>Need help?</span>
        <button
          type="button"
          className="font-semibold text-ink-600 hover:text-ink-800"
          onClick={() => toast("Not implemented")}
        >
          Reset password
        </button>
      </div>
    </AuthLayout>
  )
}
