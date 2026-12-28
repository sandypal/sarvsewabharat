/**
 * Fundraising campaigns shown on initiative pages. One active campaign per initiative.
 *
 * Every published figure must be real: the budget approved by the governing body,
 * and totals checked against bank and gateway records. Change `updated` each time
 * the totals change. A campaign disappears once `endDate` has passed and the site
 * is rebuilt; the page then shows a plain donation card.
 */
export type Campaign = {
  /** Initiative slug. To publish, it must also be a cause in lib/causes.ts. */
  slug: string;
  /** Drafts appear only in `next dev`, with a "Sample figures" label. */
  draft?: true;
  need: string;
  goal: number;
  raised: number;
  donors: number;
  /** YYYY-MM-DD */
  endDate: string;
  /** YYYY-MM-DD */
  updated: string;
  gifts: { amount: number; impact: string }[];
  budget: { item: string; amount: number }[];
  /** What happens to the money if the goal is passed or missed. */
  surplus: string;
};

const sample = {
  draft: true,
  endDate: "2027-03-31",
  updated: "2026-12-29",
  gifts: [
    { amount: 500, impact: "Sample: what ₹500 pays for" },
    { amount: 1000, impact: "Sample: what ₹1,000 pays for" },
    { amount: 5000, impact: "Sample: what ₹5,000 pays for" },
  ],
  surplus: "Sample: say here what happens to the money if the goal is passed or missed.",
} as const;

const sampleBudget = (goal: number) => [
  { item: "Sample: main cost", amount: goal * 0.7 },
  { item: "Sample: second cost", amount: goal * 0.2 },
  { item: "Sample: running costs", amount: goal * 0.1 },
];

/** To publish one: replace every figure and text with approved ones, then remove `draft`. */
export const campaigns: Campaign[] = [
  { ...sample, gifts: [...sample.gifts], slug: "shiksha-sankalp", need: "Keep a student in college", goal: 300000, raised: 126000, donors: 84, budget: sampleBudget(300000) },
  { ...sample, gifts: [...sample.gifts], slug: "shakti-sankalp", need: "Help a woman learn a skill and earn", goal: 200000, raised: 46000, donors: 31, budget: sampleBudget(200000) },
  { ...sample, gifts: [...sample.gifts], slug: "sarv-sewa-life-savers", need: "Help a blood donor reach a patient in time", goal: 150000, raised: 97500, donors: 62, budget: sampleBudget(150000) },
  { ...sample, gifts: [...sample.gifts], slug: "social-work-internship", need: "Train a young community leader", goal: 100000, raised: 8000, donors: 9, budget: sampleBudget(100000) },
];

export function activeCampaign(slug: string, today = new Date(), showDrafts = process.env.NODE_ENV === "development") {
  return campaigns.find(
    (c) => c.slug === slug && c.endDate >= today.toISOString().slice(0, 10) && (showDrafts || !c.draft),
  );
}

/** Share of the goal raised, as a whole number. It can pass 100. */
export const percentRaised = (c: Campaign) => Math.floor((c.raised / c.goal) * 100);
