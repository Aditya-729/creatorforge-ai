import axios from "axios";
import { AIMessage, AIProviderResponse } from "../types";
import { env } from "../config/env";
import { AIProviderError } from "../utils/errors";

interface PerplexityResponse {
  id: string;
  choices: Array<{
    message: {
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
  model: string;
}

export async function callPerplexity(
  messages: AIMessage[],
  temperature = 0.8
): Promise<AIProviderResponse> {
  try {
    const response = await axios.post<PerplexityResponse>(
      "https://api.perplexity.ai/chat/completions",
      {
        model: env.PERPLEXITY_MODEL,
        messages,
        temperature,
        max_tokens: 2000,
      },
      {
        headers: {
          Authorization: `Bearer ${env.PERPLEXITY_API_KEY}`,
          "Content-Type": "application/json",
        },
        timeout: 30000,
      }
    );

    const content = response.data.choices[0]?.message?.content;
    if (!content) {
      throw new AIProviderError("Perplexity returned an empty response");
    }

    return {
      content,
      model: response.data.model,
      usage: {
        promptTokens: response.data.usage.prompt_tokens,
        completionTokens: response.data.usage.completion_tokens,
        totalTokens: response.data.usage.total_tokens,
      },
    };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      const status = err.response?.status;
      const message = err.response?.data?.error?.message || err.message;

      if (status === 401) throw new AIProviderError("Invalid Perplexity API key");
      if (status === 429) throw new AIProviderError("Perplexity rate limit exceeded. Please try again shortly.");
      if (status === 500) throw new AIProviderError("Perplexity service error. Please try again.");
      if (err.code === "ECONNABORTED") throw new AIProviderError("Perplexity request timed out");

      throw new AIProviderError(`Perplexity API error: ${message}`);
    }
    throw err;
  }
}
