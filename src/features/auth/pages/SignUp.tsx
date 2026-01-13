import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import toast from "react-hot-toast"
import { useMutation } from "@tanstack/react-query"
import { AuthLayout } from "../components/AuthLayout"
import { InputField } from "../../../shared/ui/InputField"
import { Button } from "../../../shared/ui/Button"
import { signUpWithEmail } from "../api/authService"
import { setAuthToken } from "../../../shared/utils/auth"
import { getErrorMessage } from "../../../shared/api/errors"

const signUpSchema = z
  .object({
    name: z.string().min(2, "Enter your full name."),
    email: z.string().email("Enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z
      .string()
      .min(8, "Password confirmation must be at least 8 characters."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  })

type SignUpValues = z.infer<typeof signUpSchema>

export function SignUpPage() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  })
  const signUpMutation = useMutation({
    mutationFn: signUpWithEmail,
  })

  const onSubmit = async (values: SignUpValues) => {
    try {
      const response = await signUpMutation.mutateAsync({
        name: values.name,
        email: values.email,
        password: values.password,
      })
      setAuthToken(response.accessToken)
      toast.success("Account created.")
      navigate("/dashboard", { replace: true })
    } catch (error) {
      const message = getErrorMessage(error)
      toast.error(message, { id: message })
    }
  }
  const isWorking = isSubmitting || signUpMutation.isPending

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Bring your finance team together with real-time cash insights."
      footerLabel="Already have an account?"
      footerAction="Sign in"
      footerTo="/sign-in"
    >
      <form
        className="space-y-5"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <fieldset className="space-y-4" disabled={isWorking}>
          <InputField
            id="name"
            label="Full name"
            type="text"
            autoComplete="name"
            error={errors.name?.message}
            placeholder="Alex Morgan"
            {...register("name")}
          />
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
            autoComplete="new-password"
            error={errors.password?.message}
            placeholder="••••••••"
            {...register("password")}
          />
          <InputField
            id="confirmPassword"
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            placeholder="••••••••"
            {...register("confirmPassword")}
          />
        </fieldset>
        <Button className="w-full" type="submit" loading={isWorking}>
          Create account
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
        Sign up with Google
      </Button>
    </AuthLayout>
  )
}
