"use client";

import { notFound } from "next/navigation";

import { useAppState } from "@/components/app-state-provider";
import { Badge } from "@/components/badge";
import { PageContainer } from "@/components/page-container";
import { ReviewCard } from "@/components/review-card";
import { ReviewForm } from "@/components/review-form";
import { TurfRatingBreakdown } from "@/components/turf-rating-breakdown";

export function TurfDetailView({ id }: { id: string }) {
  const { turfs } = useAppState();
  const turf = turfs.find((item) => item.id === id);

  if (!turf) {
    notFound();
  }

  return (
    <PageContainer className="py-10">
      <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">{turf.area}</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white">{turf.name}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{turf.address}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Badge tone="green">{turf.rating.toFixed(1)} rating</Badge>
            <Badge>{turf.reviewCount} reviews</Badge>
            <Badge>৳{turf.pricePerHour}/hr</Badge>
            <Badge>{turf.openingHours}</Badge>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {turf.images.map((image) => (
              <div
                key={image}
                className="flex h-52 items-end rounded-[28px] border border-border bg-[linear-gradient(145deg,rgba(22,163,74,0.22),rgba(5,7,5,0.55))] p-4"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">Gallery placeholder</p>
                  <p className="mt-2 text-sm text-white">{image}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-[28px] border border-border bg-card p-5">
            <h2 className="text-xl font-bold text-white">Facilities</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {turf.facilities.map((facility) => (
                <Badge key={facility}>{facility}</Badge>
              ))}
            </div>
            <h2 className="mt-6 text-xl font-bold text-white">Supported formats</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {turf.formats.map((format) => (
                <Badge key={format} tone="green">
                  {format}
                </Badge>
              ))}
            </div>
            <div className="mt-6 rounded-3xl border border-dashed border-border p-4 text-sm text-muted">
              This MVP keeps media and booking lightweight. Real photos, live availability, and booking slots should come from storage and backend services later.
            </div>
          </div>
          <TurfRatingBreakdown breakdown={turf.ratingBreakdown} />
        </div>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_0.95fr]">
        <div className="space-y-5">
          <h2 className="text-2xl font-bold text-white">Recent reviews</h2>
          {turf.reviews.length > 0 ? (
            turf.reviews.map((review) => <ReviewCard key={review.id} review={review} />)
          ) : (
            <div className="rounded-[28px] border border-dashed border-border bg-card p-5 text-sm text-muted">
              No reviews yet. Be the first to leave a local session review for this turf.
            </div>
          )}
        </div>
        <ReviewForm turfId={turf.id} />
      </section>
    </PageContainer>
  );
}
