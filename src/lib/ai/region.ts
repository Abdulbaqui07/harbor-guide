/**
 * Gemini's terms allow only Paid Services for apps made available to users in
 * the EEA, Switzerland and the UK. On the free tier the AI endpoints refuse
 * those visitors; set GEMINI_PAID_TIER=true once billing is enabled.
 *
 * x-vercel-ip-country is set by Vercel's edge; locally it is absent and the
 * check passes.
 */
const PAID_ONLY_COUNTRIES = new Set([
  // EU
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU",
  "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  // rest of the EEA, Switzerland, UK
  "IS", "LI", "NO", "CH", "GB",
]);

export const REGION_BLOCKED_MESSAGE =
  "The AI features of this demo are not available in your region.";

export function isRegionBlocked(req: Request): boolean {
  if (process.env.GEMINI_PAID_TIER === "true") return false;
  const country = req.headers.get("x-vercel-ip-country")?.toUpperCase();
  return Boolean(country && PAID_ONLY_COUNTRIES.has(country));
}
