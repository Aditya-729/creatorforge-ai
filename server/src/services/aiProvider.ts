import { AIMessage, AIProviderResponse } from "../types";
import { env } from "../config/env";
import { AIProviderError, ConfigurationError } from "../utils/errors";
import { callOpenAI } from "./openaiProvider";
import { callPerplexity } from "./perplexityProvider";

export async function callAI(
  messages: AIMessage[],
  temperature = 0.8
): Promise<AIProviderResponse> {
  const provider = env.AI_PROVIDER;

  try {
    if (provider === "openai") {
      if (!env.OPENAI_API_KEY) {
        throw new ConfigurationError("OPENAI_API_KEY is not configured");
      }
      return await callOpenAI(messages, temperature);
    }

    if (provider === "perplexity") {
      if (!env.PERPLEXITY_API_KEY) {
        throw new ConfigurationError("PERPLEXITY_API_KEY is not configured");
      }
      return await callPerplexity(messages, temperature);
    }

    throw new ConfigurationError(`Unknown AI_PROVIDER: ${provider}`);
  } catch (err) {
    if (err instanceof ConfigurationError) throw err;
    if (err instanceof AIProviderError) throw err;
    const message = err instanceof Error ? err.message : "Unknown AI provider error";
    throw new AIProviderError(`AI provider (${provider}) failed: ${message}`);
  }
}
