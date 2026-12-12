import { auth } from "@clerk/nextjs/server";
import { PLANS, PLAN_LIMITS, PlanType } from "@/lib/subscription-constants";

export const getUserPlan = async (): Promise<PlanType> => {
  const { has, userId } = await auth();

  if (!userId) return PLANS.FREE;

  if (has({ plan: "professional" })) return PLANS.PROFESSIONAL;
  if (has({ plan: "explorer" })) return PLANS.EXPLORER;

  return PLANS.FREE;
};

export const getPlanLimits = async () => {
  const plan = await getUserPlan();
  return PLAN_LIMITS[plan];
};
