import { ChatOpenAI } from "@langchain/openai";

/**
 * DeepSeek V4.1 Flash, served by Verda's OpenAI-compatible endpoint.
 *
 * Structured output must use method "jsonSchema": forced tool calls come back
 * empty on this endpoint, while response_format json_schema is enforced.
 */
export const DEFAULT_MODEL = "deepseek-4-1-flash-1017";
export const DEFAULT_BASE_URL = "https://inference.verda.com/v1";

export function isModelConfigured(): boolean {
  return Boolean(process.env.DEEPSEEK_API_KEY);
}

export function chatModel(opts: { maxTokens: number; temperature?: number }) {
  return new ChatOpenAI({
    model: process.env.DEEPSEEK_MODEL || DEFAULT_MODEL,
    apiKey: process.env.DEEPSEEK_API_KEY,
    configuration: { baseURL: process.env.DEEPSEEK_BASE_URL || DEFAULT_BASE_URL },
    maxTokens: opts.maxTokens,
    temperature: opts.temperature,
  });
}
