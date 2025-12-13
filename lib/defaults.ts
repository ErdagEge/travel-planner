import type { TripInput } from "./types";

export const DEFAULT_TRIP_INPUT: TripInput = {
  city: "",
  startDate: "",
  days: 5,
  preferences: {
    budget: "medium",
    walkingLevel: "normal",
    likes: {
      museums: true,
      nature: false,
      walking: true,
      food: true,
      shopping: false,
    },
  },
};
