import Link from "next/link";

import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { MatchCard } from "@/components/match-card";
import { PageContainer } from "@/components/page-container";
import { SectionHeading } from "@/components/section-heading";
import { TurfCard } from "@/components/turf-card";
import { matches, turfs } from "@/data/mock-data";

export default function HomePage() {
  const featuredTurfs = turfs.slice(0, 3);
  const upcomingMatches = matches.slice(0, 3);

  return (
    <div className="pb-20">
      <PageContainer className="pt-10 sm:pt-14">
        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="rounded-[36px] border border-border bg-card px-6 py-8 shadow-panel sm:px-8 sm:py-10">
            <Badge tone="green">Dhaka football community MVP</Badge>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Find a turf. Find players. Play football.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              TurfMate helps local players discover reliable football turfs, compare prices and ratings, and fill pickup games without exposing exact live location.
            </p>
            <div className="mt-8 rounded-[28px] border border-border bg-background p-3 sm:flex sm:items-center sm:gap-3">
              <input
                className="w-full border-0 bg-transparent px-3 py-3 text-base text-white outline-none placeholder:text-muted"
                placeholder="Search Mirpur, Banani, Bashundhara, or a turf name"
              />
              <Button className="mt-3 w-full sm:mt-0 sm:w-auto">Search</Button>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/turfs">
                <Button>Explore Turfs</Button>
              </Link>
              <Link href="/matches">
                <Button variant="secondary">Find Matches</Button>
              </Link>
            </div>
          </div>
          <div className="rounded-[36px] border border-border bg-card p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Live utility snapshot</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {[
                ["Active turfs", "8 verified listings"],
                ["Open matches", "5 joinable tonight and this week"],
                ["Player trust", "Area-level profiles with reliability signals"],
                ["Safety", "Meet at verified public/commercial turfs"]
              ].map(([label, value]) => (
                <div key={label} className="rounded-3xl border border-border bg-background p-5">
                  <p className="text-sm text-muted">{label}</p>
                  <p className="mt-3 text-xl font-bold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </PageContainer>

      <PageContainer className="mt-20">
        <SectionHeading
          eyebrow="Featured turfs"
          title="Trusted places to run weekly football"
          description="Start with a few strong options across Dhaka. Ratings, formats, price, and facilities are all visible before you commit."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featuredTurfs.map((turf) => (
            <TurfCard key={turf.id} turf={turf} />
          ))}
        </div>
      </PageContainer>

      <PageContainer className="mt-20">
        <SectionHeading
          eyebrow="Upcoming matches"
          title="Pickup games that still need players"
          description="Join open games by area, format, and level. No direct messages yet; TurfMate keeps things simple and public."
        />
        <div className="mt-10 grid gap-6">
          {upcomingMatches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </PageContainer>
    </div>
  );
}
