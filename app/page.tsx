import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Plan trips fast</h1>
      <p className="text-muted-foreground">
        Create a day-by-day itinerary in minutes.
      </p>

      <div className="flex gap-3">
        <Link
          href="/plan"
          className="inline-flex items-center rounded-md bg-black px-4 py-2 text-white"
        >
          Plan a new trip
        </Link>

        <Link
          href="/trips"
          className="inline-flex items-center rounded-md border px-4 py-2"
        >
          View saved trips
        </Link>
      </div>
    </div>
  );
}
