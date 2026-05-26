import { PageContainer } from "@/components/page-container";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <PageContainer className="flex flex-col gap-3 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>TurfMate MVP for turf discovery, pickup games, and player trust signals.</p>
        <p>Area-level location only. No live tracking, private DM, or booking flow yet.</p>
      </PageContainer>
    </footer>
  );
}
