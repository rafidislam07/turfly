import { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm text-white outline-none placeholder:text-muted focus:border-primary",
        className
      )}
      {...props}
    />
  );
}
