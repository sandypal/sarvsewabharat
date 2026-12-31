/** Text shown to donors from a link, so only plain letters, numbers and a few marks are allowed. */
const allowed = /^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} .,'’&-]{1,39}$/u;

export function cleanFundraiser(value: string | null) {
  const name = (value ?? "").trim().replace(/\s+/g, " ");
  return allowed.test(name) ? name : "";
}
