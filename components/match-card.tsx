"use client";

import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { Match } from "@/lib/types";
import { formatShortCurrency } from "@/lib/utils";

export function MatchCard({
  match,
  onJoin
}: {
  match: Match;
  onJoin?: (matchId: string) => void;
}) {
  const spotsLeft = Math.max(match.playersNeeded - match.playersJoined, 0);

  return (
    <article className="rounded-[28px] border border-border bg-card p-5 shadow-panel">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-bold text-white">{match.turfName}</h3>
            <Badge tone={match.status === "Open" ? "green" : "muted"}>{match.status}</Badge>
          </div>
          <p className="mt-2 text-sm text-muted">
            {match.area} · {match.date} · {match.startTime} - {match.endTime}
          </p>
        </div>
        <div className="rounded-2xl border border-primary/30 bg-primary/10 px-3 py-2 text-right">
          <p className="text-sm text-muted">Cost/player</p>
          <p className="text-lg font-bold text-white">{formatShortCurrency(match.costPerPlayer)}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Badge>{match.format}</Badge>
        <Badge>{match.skillLevel}</Badge>
        <Badge>{match.playersJoined}/{match.playersNeeded} joined</Badge>
        <Badge tone="muted">{spotsLeft} spots left</Badge>
      </div>
      <p className="mt-5 text-sm leading-6 text-muted">{match.notes}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm text-muted">
          Hosted by <span className="font-semibold text-white">{match.hostName}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="ghost">
            Report
          </Button>
          <Button type="button" variant="ghost">
            Block
          </Button>
          {onJoin ? (
            <Button type="button" disabled={match.status === "Filled"} onClick={() => onJoin(match.id)}>
              {match.status === "Filled" ? "Match Full" : "Join Match"}
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
