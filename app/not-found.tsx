import Link from "next/link";

import { Button } from "@/components/button";
import { PageContainer } from "@/components/page-container";

export default function NotFound() {
  return (
    <PageContainer className="flex min-h-[70vh] items-center justify-center py-10">
      <div className="rounded-[32px] border border-border bg-card p-8 text-center shadow-panel">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">404</p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white">Page not found</h1>
        <p className="mt-4 max-w-md text-sm text-muted">
          The route does not exist in this MVP. Use the main navigation to explore turfs, matches, and player profile pages.
        </p>
        <Link href="/" className="mt-6 inline-flex">
          <Button>Go home</Button>
        </Link>
      </div>
    </PageContainer>
  );
}
