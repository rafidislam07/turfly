"use client";

import { Dispatch, SetStateAction } from "react";

import { Input } from "@/components/input";
import { Select } from "@/components/select";
import { areaOptions } from "@/data/mock-data";
import { Facility, TurfFormat } from "@/lib/types";

export type TurfFilters = {
  query: string;
  area: string;
  maxPrice: string;
  minRating: string;
  format: string;
  facilities: Facility[];
};

export const defaultTurfFilters: TurfFilters = {
  query: "",
  area: "",
  maxPrice: "",
  minRating: "",
  format: "",
  facilities: []
};

const facilities: Facility[] = ["parking", "washroom", "changing room", "lights"];
const formats: TurfFormat[] = ["5v5", "6v6", "7v7"];

export function TurfFilterBar({
  filters,
  setFilters
}: {
  filters: TurfFilters;
  setFilters: Dispatch<SetStateAction<TurfFilters>>;
}) {
  const toggleFacility = (facility: Facility) => {
    setFilters((current) => ({
      ...current,
      facilities: current.facilities.includes(facility)
        ? current.facilities.filter((item) => item !== facility)
        : [...current.facilities, facility]
    }));
  };

  return (
    <div className="rounded-[28px] border border-border bg-card p-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
        <div>
          <label className="mb-2 block text-sm font-medium text-white">Search</label>
          <Input
            placeholder="Area or turf name"
            value={filters.query}
            onChange={(event) => setFilters((current) => ({ ...current, query: event.target.value }))}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-white">Area</label>
          <Select value={filters.area} onChange={(event) => setFilters((current) => ({ ...current, area: event.target.value }))}>
            <option value="">All areas</option>
            {areaOptions.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-white">Max price</label>
          <Select
            value={filters.maxPrice}
            onChange={(event) => setFilters((current) => ({ ...current, maxPrice: event.target.value }))}
          >
            <option value="">Any</option>
            <option value="2500">Up to ৳2500/hr</option>
            <option value="3000">Up to ৳3000/hr</option>
            <option value="3500">Up to ৳3500/hr</option>
          </Select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-white">Minimum rating</label>
          <Select
            value={filters.minRating}
            onChange={(event) => setFilters((current) => ({ ...current, minRating: event.target.value }))}
          >
            <option value="">Any</option>
            <option value="4">4.0+</option>
            <option value="4.3">4.3+</option>
            <option value="4.6">4.6+</option>
          </Select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-white">Format</label>
          <Select
            value={filters.format}
            onChange={(event) => setFilters((current) => ({ ...current, format: event.target.value }))}
          >
            <option value="">All formats</option>
            {formats.map((format) => (
              <option key={format} value={format}>
                {format}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <label className="mb-3 block text-sm font-medium text-white">Facilities</label>
          <div className="flex flex-wrap gap-2">
            {facilities.map((facility) => (
              <button
                key={facility}
                className={`rounded-full border px-3 py-2 text-sm transition ${
                  filters.facilities.includes(facility)
                    ? "border-primary bg-primary/10 text-white"
                    : "border-border text-muted hover:text-white"
                }`}
                onClick={() => toggleFacility(facility)}
                type="button"
              >
                {facility}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
