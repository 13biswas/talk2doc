export const PLANS = {
  FREE: "free",
  EXPLORER: "explorer",
  PROFESSIONAL: "professional",
} as const;

export type PlanType = (typeof PLANS)[keyof typeof PLANS];
// equivalent to:
// export type PlanType = "free" | "explorer" | "professional";

export interface PlanLimits {
  maxDocs: number;
  maxSessionsPerMonth: number;
  maxDurationPerSession: number; // in minutes
  hasSessionHistory: boolean;
}

export const PLAN_LIMITS: Record<PlanType, PlanLimits> = {
  [PLANS.FREE]: {
    maxDocs: 1,
    maxSessionsPerMonth: 5,
    maxDurationPerSession: 5,
    hasSessionHistory: false,
  },
  [PLANS.EXPLORER]: {
    maxDocs: 10,
    maxSessionsPerMonth: 100,
    maxDurationPerSession: 15,
    hasSessionHistory: true,
  },
  [PLANS.PROFESSIONAL]: {
    maxDocs: 100,
    maxSessionsPerMonth: 300,
    maxDurationPerSession: 60,
    hasSessionHistory: true,
  },
};

export const getCurrentBillingPeriodStart = (): Date => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
};
