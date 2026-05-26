"use client";

import {
  startTransition,
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

import { matches as initialMatches, turfs as initialTurfs } from "@/data/mock-data";
import { Match, Review, Turf } from "@/lib/types";

type CreateMatchInput = Omit<Match, "id" | "status" | "playersJoined">;

type AppStateContextValue = {
  turfs: Turf[];
  matches: Match[];
  addReview: (turfId: string, review: Omit<Review, "id" | "createdAt">) => void;
  joinMatch: (matchId: string) => void;
  createMatch: (match: CreateMatchInput) => void;
};

const TURFS_KEY = "turfmate:turfs";
const MATCHES_KEY = "turfmate:matches";

const AppStateContext = createContext<AppStateContextValue | null>(null);

const recomputeTurf = (turf: Turf): Turf => {
  const reviewCount = turf.reviews.length;
  const rating =
    reviewCount > 0
      ? turf.reviews.reduce((sum, review) => sum + review.rating, 0) / reviewCount
      : turf.rating;

  const turfQuality =
    reviewCount > 0
      ? turf.reviews.reduce((sum, review) => sum + review.turfQuality, 0) / reviewCount
      : turf.ratingBreakdown.turfQuality;
  const lighting =
    reviewCount > 0
      ? turf.reviews.reduce((sum, review) => sum + review.lighting, 0) / reviewCount
      : turf.ratingBreakdown.lighting;
  const value =
    reviewCount > 0
      ? turf.reviews.reduce((sum, review) => sum + review.value, 0) / reviewCount
      : turf.ratingBreakdown.value;
  const facilities =
    reviewCount > 0
      ? turf.reviews.reduce((sum, review) => sum + review.facilities, 0) / reviewCount
      : turf.ratingBreakdown.facilities;

  return {
    ...turf,
    rating: Number(rating.toFixed(1)),
    reviewCount,
    ratingBreakdown: {
      turfQuality: Number(turfQuality.toFixed(1)),
      lighting: Number(lighting.toFixed(1)),
      value: Number(value.toFixed(1)),
      facilities: Number(facilities.toFixed(1)),
      management: turf.ratingBreakdown.management
    }
  };
};

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [turfs, setTurfs] = useState<Turf[]>(initialTurfs);
  const [matches, setMatches] = useState<Match[]>(initialMatches);
  const hasHydratedStorage = useRef(false);

  useEffect(() => {
    queueMicrotask(() => {
      const storedTurfs = window.localStorage.getItem(TURFS_KEY);
      const storedMatches = window.localStorage.getItem(MATCHES_KEY);

      hasHydratedStorage.current = true;

      startTransition(() => {
        if (storedTurfs) {
          setTurfs(JSON.parse(storedTurfs) as Turf[]);
        }

        if (storedMatches) {
          setMatches(JSON.parse(storedMatches) as Match[]);
        }
      });
    });
  }, []);

  useEffect(() => {
    if (!hasHydratedStorage.current) {
      return;
    }

    window.localStorage.setItem(TURFS_KEY, JSON.stringify(turfs));
  }, [turfs]);

  useEffect(() => {
    if (!hasHydratedStorage.current) {
      return;
    }

    window.localStorage.setItem(MATCHES_KEY, JSON.stringify(matches));
  }, [matches]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      turfs,
      matches,
      addReview: (turfId, review) => {
        setTurfs((current) =>
          current.map((turf) => {
            if (turf.id !== turfId) {
              return turf;
            }

            const nextReview: Review = {
              ...review,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString().slice(0, 10)
            };

            return recomputeTurf({
              ...turf,
              reviews: [nextReview, ...turf.reviews]
            });
          })
        );
      },
      joinMatch: (matchId) => {
        setMatches((current) =>
          current.map((match) => {
            if (match.id !== matchId || match.status === "Filled") {
              return match;
            }

            const nextJoined = Math.min(match.playersJoined + 1, match.playersNeeded);

            return {
              ...match,
              playersJoined: nextJoined,
              status: nextJoined >= match.playersNeeded ? "Filled" : "Open"
            };
          })
        );
      },
      createMatch: (match) => {
        setMatches((current) => [
          {
            ...match,
            id: crypto.randomUUID(),
            playersJoined: 1,
            status: "Open"
          },
          ...current
        ]);
      }
    }),
    [matches, turfs]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export const useAppState = () => {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAppState must be used within AppStateProvider");
  }

  return context;
};
