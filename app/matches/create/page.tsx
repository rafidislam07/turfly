import Link from "next/link";

import { MatchCreateForm } from "@/components/match-create-form";
import { PageContainer } from "@/components/page-container";
import { Button } from "@/components/button";

export default function CreateMatchPage() {
  return (
    <PageContainer className="py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Host a game</p>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Publish a local pickup match using area-level details. No private DM flow yet; keep notes clear and confirm timing publicly.
          </p>
        </div>
        <Link href="/matches">
          <Button variant="secondary">Back to matches</Button>
        </Link>
      </div>
      <div className="mb-6 rounded-[28px] border border-dashed border-border bg-card/60 p-4 text-sm text-muted">
        Safety note: Meet at verified public/commercial turfs and confirm details before joining.
      </div>
      <MatchCreateForm />
    </PageContainer>
  );
}
