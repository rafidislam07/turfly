export function TurfRatingBreakdown({
  breakdown
}: {
  breakdown: {
    turfQuality: number;
    lighting: number;
    value: number;
    facilities: number;
    management: number;
  };
}) {
  const rows = [
    { label: "Turf quality", value: breakdown.turfQuality },
    { label: "Lighting", value: breakdown.lighting },
    { label: "Value", value: breakdown.value },
    { label: "Facilities", value: breakdown.facilities },
    { label: "Management", value: breakdown.management }
  ];

  return (
    <div className="rounded-[28px] border border-border bg-card p-5">
      <h3 className="text-xl font-bold text-white">Rating breakdown</h3>
      <div className="mt-5 space-y-4">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-white">{row.label}</span>
              <span className="text-muted">{row.value.toFixed(1)}/5</span>
            </div>
            <div className="h-2 rounded-full bg-background">
              <div className="h-2 rounded-full bg-primary" style={{ width: `${(row.value / 5) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
