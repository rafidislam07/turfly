import Link from "next/link";

import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { Turf } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function TurfCard({ turf }: { turf: Turf }) {
  return (
    <article className="overflow-hidden rounded-[28px] border border-border bg-card shadow-panel">
      <div className="relative h-48 border-b border-border bg-[linear-gradient(135deg,rgba(22,163,74,0.2),rgba(5,7,5,0.4)),repeating-linear-gradient(90deg,transparent,transparent_52px,rgba(255,255,255,0.03)_52px,rgba(255,255,255,0.03)_53px)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_45%)]" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Photo placeholder</p>
            <p className="mt-1 text-sm text-white">{turf.images[0]}</p>
          </div>
          <Badge tone="green">{turf.formats.join(" · ")}</Badge>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">{turf.name}</h3>
            <p className="mt-1 text-sm text-muted">
              {turf.area} · {turf.distanceKm} km away
            </p>
          </div>
          <div className="rounded-2xl border border-primary/30 bg-primary/10 px-3 py-2 text-right">
            <p className="text-lg font-bold text-white">{turf.rating.toFixed(1)}</p>
            <p className="text-xs text-muted">{turf.reviewCount} reviews</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {turf.facilities.slice(0, 3).map((facility) => (
            <Badge key={facility}>{facility}</Badge>
          ))}
        </div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Price</p>
            <p className="mt-1 text-lg font-semibold text-white">{formatCurrency(turf.pricePerHour)}</p>
          </div>
          <Link href={`/turfs/${turf.id}`}>
            <Button>View Details</Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
