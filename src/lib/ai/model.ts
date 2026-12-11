import { ChatOpenAI } from "@langchain/openai";

/**
 * Google Gemini through its OpenAI-compatible endpoint, so the LangChain code
 * stays provider-neutral. Structured output uses method "jsonSchema"
 * (response_format json_schema), which Gemini enforces.
 *
 * Thinking is off by default: with it on, Gemini Flash spends the token budget
 * on hidden reasoning and latency swings from 1s to over a minute.
 */
export const DEFAULT_MODEL = "gemini-3.5-flash";
export const DEFAULT_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai/";
export const DEFAULT_REASONING_EFFORT = "none";

export function isModelConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}

/**
 * timeoutMs and maxRetries keep the worst case inside the route's
 * maxDuration: a slow or overloaded model fails fast instead of being cut
 * off by the platform.
 */
export function chatModel(opts: {
  maxTokens: number;
  temperature?: number;
  timeoutMs: number;
  maxRetries: number;
}) {
  return new ChatOpenAI({
    model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
    apiKey: process.env.GEMINI_API_KEY,
    configuration: { baseURL: process.env.GEMINI_BASE_URL || DEFAULT_BASE_URL },
    maxTokens: opts.maxTokens,
    temperature: opts.temperature,
    timeout: opts.timeoutMs,
    maxRetries: opts.maxRetries,
    modelKwargs: {
      reasoning_effort: process.env.GEMINI_REASONING_EFFORT || DEFAULT_REASONING_EFFORT,
    },
  });
}
