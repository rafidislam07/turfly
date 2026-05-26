import { Review } from "@/lib/types";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="rounded-[28px] border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-base font-semibold text-white">{review.userName}</h4>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">{review.createdAt}</p>
        </div>
        <div className="rounded-2xl border border-primary/30 bg-primary/10 px-3 py-2 text-sm font-semibold text-white">
          {review.rating.toFixed(1)}/5
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">{review.comment}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-muted sm:grid-cols-4">
        <div>Turf {review.turfQuality}/5</div>
        <div>Lights {review.lighting}/5</div>
        <div>Value {review.value}/5</div>
        <div>Facilities {review.facilities}/5</div>
      </div>
    </article>
  );
}
