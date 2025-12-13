"use client";

import { useMemo, useState } from "react";

type Budget = "low" | "medium" | "high";
type WalkingLevel = "low" | "normal" | "high";

type TripDraft = {
  city: string;
  startDate: string; // ISO date string from <input type="date" />
  days: number;
  budget: Budget;
  walkingLevel: WalkingLevel;
  likes: {
    museums: boolean;
    nature: boolean;
    walking: boolean;
    food: boolean;
    shopping: boolean;
  };
};

const DEFAULT_TRIP: TripDraft = {
  city: "",
  startDate: "",
  days: 5,
  budget: "medium",
  walkingLevel: "normal",
  likes: {
    museums: true,
    nature: false,
    walking: true,
    food: true,
    shopping: false,
  },
};

export default function TripForm() {
  const [trip, setTrip] = useState<TripDraft>(DEFAULT_TRIP);
  const [submitted, setSubmitted] = useState<TripDraft | null>(null);

  const canSubmit = useMemo(() => {
    return trip.city.trim().length > 0 && trip.startDate.trim().length > 0 && trip.days >= 1;
  }, [trip.city, trip.startDate, trip.days]);

  function update<K extends keyof TripDraft>(key: K, value: TripDraft[K]) {
    setTrip((prev) => ({ ...prev, [key]: value }));
  }

  function updateLike<K extends keyof TripDraft["likes"]>(key: K, value: boolean) {
    setTrip((prev) => ({ ...prev, likes: { ...prev.likes, [key]: value } }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    // For now: just preview what we'd send to the API.
    // Next phase: POST this to /api/plan
    setSubmitted(trip);
  }

  return (
    <div className="space-y-6">
      <form onSubmit={onSubmit} className="space-y-6 rounded-md border p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-sm font-medium">City</label>
            <input
              className="w-full rounded-md border px-3 py-2"
              placeholder="Lisbon"
              value={trip.city}
              onChange={(e) => update("city", e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Start date</label>
            <input
              className="w-full rounded-md border px-3 py-2"
              type="date"
              value={trip.startDate}
              onChange={(e) => update("startDate", e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Days</label>
            <input
              className="w-full rounded-md border px-3 py-2"
              type="number"
              min={1}
              max={30}
              value={trip.days}
              onChange={(e) => update("days", Number(e.target.value))}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-sm font-medium">Budget</label>
              <select
                className="w-full rounded-md border px-3 py-2"
                value={trip.budget}
                onChange={(e) => update("budget", e.target.value as Budget)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Walking level</label>
              <select
                className="w-full rounded-md border px-3 py-2"
                value={trip.walkingLevel}
                onChange={(e) => update("walkingLevel", e.target.value as WalkingLevel)}
              >
                <option value="low">Low</option>
                <option value="normal">Normal</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
        </div>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Likes</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {(
              [
                ["museums", "Museums"],
                ["nature", "Nature"],
                ["walking", "Walking"],
                ["food", "Food"],
                ["shopping", "Shopping"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={trip.likes[key]}
                  onChange={(e) => updateLike(key, e.target.checked)}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={!canSubmit}
            className="rounded-md bg-black px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Generate plan
          </button>

          <button
            type="button"
            className="rounded-md border px-4 py-2"
            onClick={() => {
              setTrip(DEFAULT_TRIP);
              setSubmitted(null);
            }}
          >
            Reset
          </button>
        </div>

        {!canSubmit && (
          <p className="text-sm text-gray-600">
            Fill in at least a city and start date. Days must be 1+.
          </p>
        )}
      </form>

      {submitted && (
        <div className="rounded-md border p-4">
          <h2 className="text-lg font-semibold">Request preview (next: send to API)</h2>
          <pre className="mt-3 overflow-auto rounded-md bg-gray-50 p-3 text-xs">
            {JSON.stringify(submitted, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
