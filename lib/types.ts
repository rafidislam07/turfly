export type TurfFormat = "5v5" | "6v6" | "7v7";
export type Facility = "parking" | "washroom" | "changing room" | "lights";
export type SkillLevel = "Beginner" | "Casual" | "Competitive";

export type Review = {
  id: string;
  userName: string;
  rating: number;
  turfQuality: number;
  lighting: number;
  value: number;
  facilities: number;
  comment: string;
  createdAt: string;
};

export type Turf = {
  id: string;
  name: string;
  area: string;
  address: string;
  distanceKm: number;
  pricePerHour: number;
  rating: number;
  reviewCount: number;
  formats: TurfFormat[];
  facilities: Facility[];
  openingHours: string;
  images: string[];
  ratingBreakdown: {
    turfQuality: number;
    lighting: number;
    value: number;
    facilities: number;
    management: number;
  };
  reviews: Review[];
};

export type Match = {
  id: string;
  turfId: string;
  turfName: string;
  area: string;
  date: string;
  startTime: string;
  endTime: string;
  format: TurfFormat;
  skillLevel: SkillLevel;
  playersNeeded: number;
  playersJoined: number;
  costPerPlayer: number;
  hostName: string;
  notes: string;
  status: "Open" | "Filled";
};

export type Player = {
  id: string;
  name: string;
  area: string;
  positions: string[];
  skillLevel: SkillLevel;
  availability: string;
  matchesPlayed: number;
  reliability: number;
};
