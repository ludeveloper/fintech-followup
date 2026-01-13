import { z } from "zod"

const passwordRule =
  "Password must be at least 8 characters and include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character."

const passwordSchema = z
  .string()
  .min(8, passwordRule)
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/, passwordRule)

export const signInSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
})

export const signUpSchema = z.object({
  fullName: z
    .string()
    .min(2, "Enter your full name.")
    .regex(
      /^(?=.{2,})\S+\s+\S+/,
      "Enter your first and last name.",
    ),
  email: z.string().email("Enter a valid email address."),
  password: passwordSchema,
})

export type SignInValues = z.infer<typeof signInSchema>
export type SignUpValues = z.infer<typeof signUpSchema>
