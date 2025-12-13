export type Budget = "low" | "medium" | "high";
export type WalkingLevel = "low" | "normal" | "high";

export type Likes = {
  museums: boolean;
  nature: boolean;
  walking: boolean;
  food: boolean;
  shopping: boolean;
};

export type TravelPreferences = {
  budget: Budget;
  walkingLevel: WalkingLevel;
  likes: Likes;
};

export type TripInput = {
  city: string;
  startDate: string; // YYYY-MM-DD
  days: number;
  preferences: TravelPreferences;
};

export type PartOfDay = "morning" | "afternoon" | "evening";

export type Activity = {
  name: string;
  description: string;
  partOfDay: PartOfDay;
};

export type DayPlan = {
  dayIndex: number; // 1-based
  title: string;
  summary: string;
  activities: Activity[];
};

export type Itinerary = {
  city: string;
  startDate: string; // YYYY-MM-DD
  days: DayPlan[];
  notes?: string[];
};
