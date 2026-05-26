import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { Player } from "@/lib/types";

export function PlayerProfileCard({ player }: { player: Player }) {
  return (
    <div className="rounded-[32px] border border-border bg-card p-6 shadow-panel">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-accent">Player profile</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">{player.name}</h1>
          <p className="mt-2 text-sm text-muted">{player.area}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" type="button">
            Report
          </Button>
          <Button variant="secondary" type="button">
            Block
          </Button>
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-border bg-background p-5">
          <p className="text-sm text-muted">Preferred positions</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {player.positions.map((position) => (
              <Badge key={position}>{position}</Badge>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-background p-5">
          <p className="text-sm text-muted">Skill level</p>
          <p className="mt-3 text-2xl font-bold text-white">{player.skillLevel}</p>
        </div>
        <div className="rounded-3xl border border-border bg-background p-5">
          <p className="text-sm text-muted">Availability</p>
          <p className="mt-3 text-white">{player.availability}</p>
        </div>
        <div className="rounded-3xl border border-border bg-background p-5">
          <p className="text-sm text-muted">Reliability</p>
          <p className="mt-3 text-2xl font-bold text-white">{player.reliability}%</p>
          <p className="mt-2 text-sm text-muted">{player.matchesPlayed} matches played</p>
        </div>
      </div>
      <div className="mt-6 rounded-3xl border border-dashed border-border p-5">
        <p className="text-sm font-medium text-white">Editable-looking profile panel</p>
        <p className="mt-2 text-sm text-muted">
          Profile editing, verification, attendance history, and team reputation should be backed by authenticated user records later.
        </p>
      </div>
    </div>
  );
}
