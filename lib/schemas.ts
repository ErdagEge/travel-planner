import { z } from "zod";

export const BudgetSchema = z.enum(["low", "medium", "high"]);
export const WalkingLevelSchema = z.enum(["low", "normal", "high"]);

export const LikesSchema = z.object({
  museums: z.boolean(),
  nature: z.boolean(),
  walking: z.boolean(),
  food: z.boolean(),
  shopping: z.boolean(),
});

export const TravelPreferencesSchema = z.object({
  budget: BudgetSchema,
  walkingLevel: WalkingLevelSchema,
  likes: LikesSchema,
});

export const TripInputSchema = z.object({
  city: z.string().trim().min(1, "City is required"),
  startDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "startDate must be YYYY-MM-DD"),
  days: z.number().int().min(1).max(30),
  preferences: TravelPreferencesSchema,
});

export const PartOfDaySchema = z.enum(["morning", "afternoon", "evening"]);

export const ActivitySchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  partOfDay: PartOfDaySchema,
});

export const DayPlanSchema = z.object({
  dayIndex: z.number().int().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  activities: z.array(ActivitySchema).min(1),
});

export const ItinerarySchema = z.object({
  city: z.string().min(1),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  days: z.array(DayPlanSchema).min(1),
  notes: z.array(z.string()).optional(),
});
