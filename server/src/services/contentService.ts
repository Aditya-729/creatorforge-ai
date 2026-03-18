import { v4 as uuidv4 } from "uuid";
import { GenerateRequest, GenerateResponse, RefineRequest, RefineResponse } from "../types";
import { callAI } from "./aiProvider";
import { buildGenerationPrompt, buildRefinePrompt, SYSTEM_PROMPT } from "../prompts/promptBuilder";
import { env } from "../config/env";
import { AIProviderError } from "../utils/errors";

interface GeneratedJSON {
  title?: string;
  content?: string;
  summary?: string;
  hashtags?: string[];
  cta?: string;
}

function parseAIResponse(raw: string): GeneratedJSON {
  // Strip markdown code fences if present
  const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  try {
    return JSON.parse(cleaned) as GeneratedJSON;
  } catch {
    // Fallback: treat entire response as content
    return {
      title: "Generated Content",
      content: raw,
      summary: "AI-generated content",
      hashtags: [],
      cta: "",
    };
  }
}

export async function generateContent(req: GenerateRequest): Promise<GenerateResponse> {
  const userPrompt = buildGenerationPrompt(req);

  const aiResponse = await callAI(
    [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
    0.85
  );

  const parsed = parseAIResponse(aiResponse.content);

  if (!parsed.content) {
    throw new AIProviderError("AI returned content in an unexpected format");
  }

  return {
    id: uuidv4(),
    title: parsed.title || "Generated Content",
    content: parsed.content,
    summary: parsed.summary || "",
    hashtags: Array.isArray(parsed.hashtags) ? parsed.hashtags : [],
    cta: parsed.cta || "",
    metadata: {
      contentType: req.contentType,
      tone: req.tone,
      length: req.length,
      creatorStyle: req.creatorStyle,
      generatedAt: new Date().toISOString(),
      provider: env.AI_PROVIDER,
    },
  };
}

export async function refineContent(req: RefineRequest): Promise<RefineResponse> {
  const userPrompt = buildRefinePrompt(req);

  const refineSystemPrompt = `You are an expert content editor. Your job is to refine and improve content based on specific instructions. Return only the refined content — no explanations, no JSON wrapper, just the improved text.`;

  const aiResponse = await callAI(
    [
      { role: "system", content: refineSystemPrompt },
      { role: "user", content: userPrompt },
    ],
    0.75
  );

  return {
    refinedContent: aiResponse.content.trim(),
    refineMode: req.refineMode,
  };
}
