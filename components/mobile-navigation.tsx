"use client";

import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/utils";

export function MobileNavigation({
  items
}: {
  items: Array<{ href: string; label: string }>;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        aria-label="Toggle navigation"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-white"
        onClick={() => setOpen((current) => !current)}
      >
        <span className="text-lg">{open ? "×" : "≡"}</span>
      </button>
      <div
        className={cn(
          "absolute right-0 top-14 w-56 rounded-3xl border border-border bg-card p-3 shadow-panel transition",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        )}
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-2xl px-3 py-2 text-sm text-white transition hover:bg-background"
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
