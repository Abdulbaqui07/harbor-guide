/**
 * DeepSeek V4.1 Flash on Verda, USD per million tokens. Kept free of imports
 * so client components can use it without pulling LangChain into the bundle.
 */
export const MODEL_LABEL = "deepseek-4-1-flash";
export const IN_PER_MTOK = 0.075;
export const OUT_PER_MTOK = 0.3;

export function costOf(usage: { input: number; output: number }): number {
  return (usage.input / 1e6) * IN_PER_MTOK + (usage.output / 1e6) * OUT_PER_MTOK;
}
