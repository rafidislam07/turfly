"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { useAppState } from "@/components/app-state-provider";

const scoreOptions = [5, 4.5, 4, 3.5, 3];

export function ReviewForm({ turfId }: { turfId: string }) {
  const { addReview } = useAppState();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    userName: "Guest Player",
    rating: "4.5",
    turfQuality: "4",
    lighting: "4",
    value: "4",
    facilities: "4",
    comment: ""
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addReview(turfId, {
      userName: form.userName,
      rating: Number(form.rating),
      turfQuality: Number(form.turfQuality),
      lighting: Number(form.lighting),
      value: Number(form.value),
      facilities: Number(form.facilities),
      comment: form.comment
    });
    setSubmitted(true);
    setForm((current) => ({ ...current, comment: "" }));
  };

  return (
    <div className="rounded-[28px] border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl font-bold text-white">Add a review</h3>
        {submitted ? <span className="text-sm text-accent">Saved to local session</span> : null}
      </div>
      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            aria-label="Your name"
            value={form.userName}
            onChange={(event) => setForm((current) => ({ ...current, userName: event.target.value }))}
          />
          <label className="text-sm text-white">
            <span className="mb-2 block">Overall rating</span>
            <select
              className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm text-white"
              value={form.rating}
              onChange={(event) => setForm((current) => ({ ...current, rating: event.target.value }))}
            >
              {scoreOptions.map((score) => (
                <option key={score} value={score}>
                  {score}
                </option>
              ))}
            </select>
          </label>
          {[
            ["turfQuality", "Turf quality"],
            ["lighting", "Lighting"],
            ["value", "Value"],
            ["facilities", "Facilities"]
          ].map(([key, label]) => (
            <label key={key} className="text-sm text-white">
              <span className="mb-2 block">{label}</span>
              <select
                className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm text-white"
                value={form[key as keyof typeof form] as string}
                onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
              >
                {[5, 4, 3, 2].map((score) => (
                  <option key={score} value={score}>
                    {score}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <label className="block text-sm text-white">
          <span className="mb-2 block">Comment</span>
          <textarea
            className="min-h-28 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm text-white outline-none placeholder:text-muted focus:border-primary"
            placeholder="How was the pitch, lighting, facilities, and overall experience?"
            value={form.comment}
            onChange={(event) => setForm((current) => ({ ...current, comment: event.target.value }))}
            required
          />
        </label>
        <Button type="submit">Submit review</Button>
      </form>
    </div>
  );
}
