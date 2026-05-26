import { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  tone = "default"
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "green" | "muted";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        tone === "default" && "border-border bg-card text-white",
        tone === "green" && "border-primary/40 bg-primary/10 text-accent",
        tone === "muted" && "border-border bg-background text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
