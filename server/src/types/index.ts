export type ContentType =
  | "youtube_script"
  | "linkedin_post"
  | "twitter_thread"
  | "instagram_caption"
  | "blog_intro"
  | "cold_email";

export type Tone =
  | "professional"
  | "casual"
  | "persuasive"
  | "educational"
  | "viral"
  | "storytelling";

export type ContentLength = "short" | "medium" | "long";

export type RefineMode =
  | "make_shorter"
  | "make_more_engaging"
  | "make_more_professional"
  | "add_stronger_hook"
  | "improve_cta"
  | "convert_to_thread"
  | "convert_to_linkedin";

export interface GenerateRequest {
  topic: string;
  contentType: ContentType;
  tone: Tone;
  length: ContentLength;
  creatorStyle?: string;
  additionalContext?: string;
  targetAudience?: string;
  platformGoal?: string;
}

export interface GenerateResponse {
  id: string;
  title: string;
  content: string;
  summary: string;
  hashtags: string[];
  cta: string;
  metadata: {
    contentType: ContentType;
    tone: Tone;
    length: ContentLength;
    creatorStyle?: string;
    generatedAt: string;
    provider: string;
  };
}

export interface RefineRequest {
  originalContent: string;
  refineMode: RefineMode;
  creatorStyle?: string;
}

export interface RefineResponse {
  refinedContent: string;
  refineMode: RefineMode;
}

export interface StylePreset {
  id: string;
  name: string;
  description: string;
  traits: string[];
  recommendedContentTypes: ContentType[];
  promptInstructions: string;
  hookAggressiveness: "low" | "medium" | "high" | "extreme";
  sentenceLength: "short" | "medium" | "varied";
  clarityLevel: "simple" | "moderate" | "complex";
  storytellingIntensity: "none" | "light" | "moderate" | "heavy";
  ctaStyle: "soft" | "direct" | "urgent" | "question";
  energyLevel: "calm" | "moderate" | "high" | "electric";
  idealUseCase: string;
}

export interface AIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AIProviderResponse {
  content: string;
  model: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface AppError extends Error {
  statusCode: number;
  isOperational: boolean;
}
