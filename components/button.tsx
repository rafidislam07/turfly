import { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full border px-4 py-2.5 text-sm font-semibold transition",
        variant === "primary" &&
          "border-primary bg-primary text-white hover:border-accent hover:bg-accent",
        variant === "secondary" &&
          "border-border bg-card text-white hover:border-primary hover:text-accent",
        variant === "ghost" &&
          "border-transparent bg-transparent text-muted hover:text-white",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
