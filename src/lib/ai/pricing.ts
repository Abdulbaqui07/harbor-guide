/**
 * Gemini Flash list price, USD per million tokens (paid tier; the free tier
 * costs nothing). Kept free of imports so client components can use it
 * without pulling LangChain into the bundle.
 */
export const MODEL_LABEL = "gemini-flash";
export const IN_PER_MTOK = 0.3;
export const OUT_PER_MTOK = 2.5;

export function costOf(usage: { input: number; output: number }): number {
  return (usage.input / 1e6) * IN_PER_MTOK + (usage.output / 1e6) * OUT_PER_MTOK;
}
