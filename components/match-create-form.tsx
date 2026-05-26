"use client";

import { FormEvent, useState } from "react";

import { useAppState } from "@/components/app-state-provider";
import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { Select } from "@/components/select";
import { areaOptions, turfs } from "@/data/mock-data";
import { SkillLevel, TurfFormat } from "@/lib/types";

const formats: TurfFormat[] = ["5v5", "6v6", "7v7"];
const skillLevels: SkillLevel[] = ["Beginner", "Casual", "Competitive"];

export function MatchCreateForm() {
  const { createMatch } = useAppState();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    turfId: turfs[0].id,
    area: turfs[0].area,
    date: "2026-06-05",
    startTime: "8:00 PM",
    endTime: "9:30 PM",
    format: "6v6",
    skillLevel: "Casual",
    playersNeeded: "12",
    costPerPlayer: "300",
    notes: "Friendly game. Meet at the reception 15 minutes early."
  });

  const selectedTurf = turfs.find((turf) => turf.id === form.turfId) ?? turfs[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createMatch({
      turfId: selectedTurf.id,
      turfName: selectedTurf.name,
      area: form.area,
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      format: form.format as TurfFormat,
      skillLevel: form.skillLevel as SkillLevel,
      playersNeeded: Number(form.playersNeeded),
      costPerPlayer: Number(form.costPerPlayer),
      hostName: "Rafid Hasan",
      notes: form.notes
    });
    setSubmitted(true);
  };

  return (
    <div className="rounded-[32px] border border-border bg-card p-6 shadow-panel">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Create a pickup match</h1>
          <p className="mt-2 text-sm text-muted">List an open game using area-level details only.</p>
        </div>
        {submitted ? <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-accent">Match added locally</span> : null}
      </div>
      <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <label className="text-sm text-white">
          <span className="mb-2 block">Turf</span>
          <Select
            value={form.turfId}
            onChange={(event) => {
              const turf = turfs.find((item) => item.id === event.target.value) ?? turfs[0];
              setForm((current) => ({ ...current, turfId: turf.id, area: turf.area }));
            }}
          >
            {turfs.map((turf) => (
              <option key={turf.id} value={turf.id}>
                {turf.name}
              </option>
            ))}
          </Select>
        </label>
        <label className="text-sm text-white">
          <span className="mb-2 block">Area</span>
          <Select value={form.area} onChange={(event) => setForm((current) => ({ ...current, area: event.target.value }))}>
            {areaOptions.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </Select>
        </label>
        <label className="text-sm text-white">
          <span className="mb-2 block">Date</span>
          <Input type="date" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} />
        </label>
        <label className="text-sm text-white">
          <span className="mb-2 block">Start time</span>
          <Input value={form.startTime} onChange={(event) => setForm((current) => ({ ...current, startTime: event.target.value }))} />
        </label>
        <label className="text-sm text-white">
          <span className="mb-2 block">End time</span>
          <Input value={form.endTime} onChange={(event) => setForm((current) => ({ ...current, endTime: event.target.value }))} />
        </label>
        <label className="text-sm text-white">
          <span className="mb-2 block">Format</span>
          <Select value={form.format} onChange={(event) => setForm((current) => ({ ...current, format: event.target.value }))}>
            {formats.map((format) => (
              <option key={format} value={format}>
                {format}
              </option>
            ))}
          </Select>
        </label>
        <label className="text-sm text-white">
          <span className="mb-2 block">Skill level</span>
          <Select
            value={form.skillLevel}
            onChange={(event) => setForm((current) => ({ ...current, skillLevel: event.target.value }))}
          >
            {skillLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </Select>
        </label>
        <label className="text-sm text-white">
          <span className="mb-2 block">Players needed</span>
          <Input
            type="number"
            min="10"
            max="14"
            value={form.playersNeeded}
            onChange={(event) => setForm((current) => ({ ...current, playersNeeded: event.target.value }))}
          />
        </label>
        <label className="text-sm text-white">
          <span className="mb-2 block">Cost per player</span>
          <Input
            type="number"
            min="0"
            value={form.costPerPlayer}
            onChange={(event) => setForm((current) => ({ ...current, costPerPlayer: event.target.value }))}
          />
        </label>
        <label className="text-sm text-white md:col-span-2">
          <span className="mb-2 block">Notes / rules</span>
          <textarea
            className="min-h-32 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm text-white outline-none placeholder:text-muted focus:border-primary"
            value={form.notes}
            onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
          />
        </label>
        <div className="md:col-span-2">
          <Button type="submit">Create Match</Button>
        </div>
      </form>
    </div>
  );
}
