import { initiativesData } from "@/lib/events-data";

/**
 * Programmes a company can fund. Add costs and beneficiary numbers only when
 * the team has approved a budget; until then the page asks for an enquiry.
 */
export const csrProjects = [
  {
    slug: "shiksha-sankalp",
    name: "Shiksha Sankalp",
    area: "Education",
    summary: "Help deserving students stay in school and higher education.",
    funds: ["Fee assistance and scholarships", "Books and study material", "Mentoring and career guidance"],
    reports: "Students supported, and how many continued their studies",
  },
  {
    slug: "shakti-sankalp",
    name: "Shakti Sankalp",
    area: "Women's empowerment and vocational skills",
    summary: "Help women learn job-ready skills and earn an income.",
    funds: ["Tailoring, computer and office skills courses", "Digital and financial literacy", "Safety and business guidance"],
    reports: "Women trained, and how many completed the course",
  },
  {
    slug: "sarv-sewa-life-savers",
    name: "Sarv Sewa Life Savers",
    area: "Health",
    summary: "Help voluntary blood donors reach patients in urgent need.",
    funds: ["Voluntary blood donation camps", "Donor network coordination", "Awareness activities"],
    reports: "Camps held, donors who took part and requests answered",
  },
].map((p) => ({ ...p, img: initiativesData[p.slug].img }));

export const isCsrProject = (value: string) => csrProjects.some((p) => p.slug === value);
