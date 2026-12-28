export const causes = [
  { value: "shiksha-sankalp", label: "Shiksha Sankalp: students' education", supports: "Fee assistance, scholarships, books and mentoring for students.", href: "/initiatives/shiksha-sankalp" },
  { value: "sarv-sewa-life-savers", label: "Sarv Sewa Life Savers: blood donation", supports: "Connecting voluntary blood donors with patients in urgent need.", href: "/initiatives/sarv-sewa-life-savers" },
  { value: "shakti-sankalp", label: "Shakti Sankalp: women's skills", supports: "Education, vocational and digital training, safety and enterprise support for women.", href: "/initiatives/shakti-sankalp" },
  { value: "run-for-sindhu", label: "Run For Sindhu Marathon", supports: "The annual run that funds school supplies, uniforms and exam fees.", href: "/events/run-for-sindhu-4" },
  { value: "operation-sindoor", label: "Operation Sindoor Cricket Cup", supports: "Community cricket: team kits, umpiring and grounds.", href: "/events/operation-sindoor-2" },
  { value: "sansad-darshan-yatra", label: "Sansad Darshan Yatra", supports: "Taking young people to see Parliament at work.", href: "/events/sansad-darshan-yatra" },
];

/*
 * "Where needed most" is not offered yet: the payment API has to accept the new
 * value first, otherwise those donations would fail. Once it does, add
 * { value: "where-needed-most", ... } at the top of this list.
 */

/** The cause an event page raises money for. Editions such as run-for-sindhu-3 share one cause. */
export const causeForEvent = (slug: string) => causes.find((c) => slug.startsWith(c.value));

export const isCause = (value: string | null) => causes.some((c) => c.value === value);
