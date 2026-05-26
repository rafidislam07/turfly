"use client";

import { useMemo, useState } from "react";

import { EmptyState } from "@/components/empty-state";
import { PageContainer } from "@/components/page-container";
import { SectionHeading } from "@/components/section-heading";
import { TurfCard } from "@/components/turf-card";
import {
  defaultTurfFilters,
  TurfFilterBar,
  TurfFilters
} from "@/components/turf-filter-bar";
import { useAppState } from "@/components/app-state-provider";

export default function TurfsPage() {
  const { turfs } = useAppState();
  const [filters, setFilters] = useState<TurfFilters>(defaultTurfFilters);

  const filteredTurfs = useMemo(() => {
    return turfs.filter((turf) => {
      const query = filters.query.trim().toLowerCase();
      const matchesQuery =
        !query ||
        turf.name.toLowerCase().includes(query) ||
        turf.area.toLowerCase().includes(query);
      const matchesArea = !filters.area || turf.area === filters.area;
      const matchesPrice =
        !filters.maxPrice || turf.pricePerHour <= Number(filters.maxPrice);
      const matchesRating =
        !filters.minRating || turf.rating >= Number(filters.minRating);
      const matchesFormat =
        !filters.format || turf.formats.includes(filters.format as (typeof turf.formats)[number]);
      const matchesFacilities = filters.facilities.every((facility) =>
        turf.facilities.includes(facility)
      );

      return (
        matchesQuery &&
        matchesArea &&
        matchesPrice &&
        matchesRating &&
        matchesFormat &&
        matchesFacilities
      );
    });
  }, [filters, turfs]);

  return (
    <PageContainer className="py-10">
      <SectionHeading
        eyebrow="Browse turfs"
        title="Compare turf quality, price, and match format"
        description="Use area-level filters to narrow down the pitches that fit your squad, budget, and evening schedule."
      />

      <div className="mt-10 grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)_340px]">
        <div className="xl:sticky xl:top-24 xl:self-start">
          <TurfFilterBar filters={filters} setFilters={setFilters} />
        </div>
        <div className="grid gap-6">
          {filteredTurfs.length > 0 ? (
            filteredTurfs.map((turf) => <TurfCard key={turf.id} turf={turf} />)
          ) : (
            <EmptyState
              title="No turfs match these filters"
              description="Try widening the price or rating range, or remove a facility requirement."
            />
          )}
        </div>
        <aside className="hidden rounded-[32px] border border-border bg-card p-5 shadow-panel xl:block xl:sticky xl:top-24 xl:h-[720px]">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Area map</p>
          <div className="mt-4 flex h-full flex-col rounded-[28px] border border-border bg-[linear-gradient(180deg,rgba(22,163,74,0.14),rgba(5,7,5,0.4))] p-5">
            <div className="grid flex-1 place-items-center rounded-[24px] border border-dashed border-border bg-background/70 text-center">
              <div>
                <p className="text-lg font-semibold text-white">Map placeholder</p>
                <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
                  Turf coordinates and area clusters should plug into a real map service later. For MVP, keep results area-based and privacy-safe.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </PageContainer>
  );
}
