import TripForm from "@/components/TripForm";

export default function PlanPage() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">Plan a Trip</h1>
      <p className="text-gray-600">
        Fill the trip details and generate a first draft itinerary.
      </p>

      <TripForm />
    </div>
  );
}
