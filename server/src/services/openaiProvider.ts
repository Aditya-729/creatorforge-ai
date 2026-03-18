import axios from "axios";
import { AIMessage, AIProviderResponse } from "../types";
import { env } from "../config/env";
import { AIProviderError } from "../utils/errors";

interface OpenAIResponse {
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

export async function callOpenAI(
  messages: AIMessage[],
  temperature = 0.8
): Promise<AIProviderResponse> {
  try {
    const response = await axios.post<OpenAIResponse>(
      "https://api.openai.com/v1/chat/completions",
      {
        model: env.OPENAI_MODEL,
        messages,
        temperature,
        max_tokens: 2000,
        response_format: { type: "json_object" },
      },
      {
        headers: {
          Authorization: `Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        timeout: 30000,
      }
    );

    const content = response.data.choices[0]?.message?.content;
    if (!content) {
      throw new AIProviderError("OpenAI returned an empty response");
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

      if (status === 401) throw new AIProviderError("Invalid OpenAI API key");
      if (status === 429) throw new AIProviderError("OpenAI rate limit exceeded. Please try again shortly.");
      if (status === 500) throw new AIProviderError("OpenAI service error. Please try again.");
      if (err.code === "ECONNABORTED") throw new AIProviderError("OpenAI request timed out");

      throw new AIProviderError(`OpenAI API error: ${message}`);
    }
    throw err;
  }
}
