"use client";

import { useMemo, useState } from "react";
import type { Budget, TripInput, WalkingLevel } from "@/lib/types";
import { DEFAULT_TRIP_INPUT } from "@/lib/defaults";

export default function TripForm() {
  const [trip, setTrip] = useState<TripInput>(DEFAULT_TRIP_INPUT);
  const [submitted, setSubmitted] = useState<TripInput | null>(null);

  const canSubmit = useMemo(() => {
    return trip.city.trim().length > 0 && trip.startDate.trim().length > 0 && trip.days >= 1;
  }, [trip.city, trip.startDate, trip.days]);

  function updateTrip<K extends keyof TripInput>(key: K, value: TripInput[K]) {
    setTrip((prev) => ({ ...prev, [key]: value }));
  }

  function updatePreferences<K extends keyof TripInput["preferences"]>(
    key: K,
    value: TripInput["preferences"][K]
  ) {
    setTrip((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, [key]: value },
    }));
  }

  function updateLike<K extends keyof TripInput["preferences"]["likes"]>(key: K, value: boolean) {
    setTrip((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        likes: { ...prev.preferences.likes, [key]: value },
      },
    }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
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
              onChange={(e) => updateTrip("city", e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Start date</label>
            <input
              className="w-full rounded-md border px-3 py-2"
              type="date"
              value={trip.startDate}
              onChange={(e) => updateTrip("startDate", e.target.value)}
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
              onChange={(e) => updateTrip("days", Number(e.target.value))}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-sm font-medium">Budget</label>
              <select
                className="w-full rounded-md border px-3 py-2"
                value={trip.preferences.budget}
                onChange={(e) => updatePreferences("budget", e.target.value as Budget)}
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
                value={trip.preferences.walkingLevel}
                onChange={(e) => updatePreferences("walkingLevel", e.target.value as WalkingLevel)}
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
                  checked={trip.preferences.likes[key]}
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
              setTrip(DEFAULT_TRIP_INPUT);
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
