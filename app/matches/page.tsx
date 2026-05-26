"use client";

import { useMemo, useState } from "react";

import { useAppState } from "@/components/app-state-provider";
import { EmptyState } from "@/components/empty-state";
import { MatchCard } from "@/components/match-card";
import { PageContainer } from "@/components/page-container";
import { SectionHeading } from "@/components/section-heading";
import { Select } from "@/components/select";
import { areaOptions } from "@/data/mock-data";
import { SkillLevel, TurfFormat } from "@/lib/types";

const formats: TurfFormat[] = ["5v5", "6v6", "7v7"];
const skillLevels: SkillLevel[] = ["Beginner", "Casual", "Competitive"];

export default function MatchesPage() {
  const { matches, joinMatch } = useAppState();
  const [filters, setFilters] = useState({
    area: "",
    date: "",
    skillLevel: "",
    format: ""
  });

  const filteredMatches = useMemo(
    () =>
      matches.filter((match) => {
        const matchesArea = !filters.area || match.area === filters.area;
        const matchesDate = !filters.date || match.date === filters.date;
        const matchesSkill = !filters.skillLevel || match.skillLevel === filters.skillLevel;
        const matchesFormat = !filters.format || match.format === filters.format;

        return matchesArea && matchesDate && matchesSkill && matchesFormat;
      }),
    [filters, matches]
  );

  return (
    <PageContainer className="py-10">
      <SectionHeading
        eyebrow="Pickup matches"
        title="Join nearby games that still need players"
        description="Browse area-level listings by date, format, and expected level. Meet at verified public/commercial turfs and confirm details before joining."
      />

      <div className="mt-8 rounded-[28px] border border-border bg-card p-5">
        <div className="grid gap-4 md:grid-cols-4">
          <label className="text-sm text-white">
            <span className="mb-2 block">Area</span>
            <Select value={filters.area} onChange={(event) => setFilters((current) => ({ ...current, area: event.target.value }))}>
              <option value="">All areas</option>
              {areaOptions.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </Select>
          </label>
          <label className="text-sm text-white">
            <span className="mb-2 block">Date</span>
            <Select value={filters.date} onChange={(event) => setFilters((current) => ({ ...current, date: event.target.value }))}>
              <option value="">Any date</option>
              {Array.from(new Set(matches.map((match) => match.date))).map((date) => (
                <option key={date} value={date}>
                  {date}
                </option>
              ))}
            </Select>
          </label>
          <label className="text-sm text-white">
            <span className="mb-2 block">Skill level</span>
            <Select
              value={filters.skillLevel}
              onChange={(event) => setFilters((current) => ({ ...current, skillLevel: event.target.value }))}
            >
              <option value="">All levels</option>
              {skillLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </Select>
          </label>
          <label className="text-sm text-white">
            <span className="mb-2 block">Format</span>
            <Select value={filters.format} onChange={(event) => setFilters((current) => ({ ...current, format: event.target.value }))}>
              <option value="">All formats</option>
              {formats.map((format) => (
                <option key={format} value={format}>
                  {format}
                </option>
              ))}
            </Select>
          </label>
        </div>
      </div>

      <div className="mt-6 rounded-[28px] border border-dashed border-border bg-card/60 p-4 text-sm text-muted">
        Safety note: Meet at verified public/commercial turfs and confirm details before joining.
      </div>

      <div className="mt-8 grid gap-6">
        {filteredMatches.length > 0 ? (
          filteredMatches.map((match) => (
            <MatchCard key={match.id} match={match} onJoin={joinMatch} />
          ))
        ) : (
          <EmptyState
            title="No matches found"
            description="Adjust the area, date, or level filter to see more pickup options."
            actionHref="/matches/create"
            actionLabel="Create a Match"
          />
        )}
      </div>
    </PageContainer>
  );
}
