import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Formats a YYYY-MM-DD date, for example "10 March 2027", or "10 Mar" when short. */
export function formatDay(iso: string, style: "long" | "short" = "long") {
  const options: Intl.DateTimeFormatOptions =
    style === "long" ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "short" };
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { ...options, timeZone: "UTC" });
}
