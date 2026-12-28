export type Errors<K extends string> = Partial<Record<K, string>>;

export const checks = {
  name: (v: string) => (v.trim() ? undefined : "Enter your full name."),
  email: (v: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? undefined : "Enter an email address like name@example.com.",
  phone: (v: string) =>
    /^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ""))
      ? undefined
      : "Enter a 10-digit Indian mobile number.",
  pan: (v: string) =>
    /^[A-Z]{5}\d{4}[A-Z]$/.test(v) ? undefined : "Enter a PAN like ABCDE1234F.",
};

/** Drops empty entries, and moves focus to the first field with a problem. */
export function reportErrors<K extends string>(found: Errors<K>): Errors<K> | null {
  const entries = Object.entries(found).filter(([, message]) => message);
  if (entries.length === 0) return null;
  document.getElementById(entries[0][0])?.focus();
  return Object.fromEntries(entries) as Errors<K>;
}
