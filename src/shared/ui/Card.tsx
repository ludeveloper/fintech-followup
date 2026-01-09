import type { HTMLAttributes, ReactNode } from "react"
import { cn } from "../utils/cn"

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card bg-white p-6 shadow-card transition-shadow duration-200 hover:shadow-soft-lg",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
