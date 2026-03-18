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

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code: string;
  };
}

export interface HistoryEntry {
  id: string;
  topic: string;
  result: GenerateResponse;
  createdAt: string;
}

export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  youtube_script: "YouTube Script",
  linkedin_post: "LinkedIn Post",
  twitter_thread: "Twitter/X Thread",
  instagram_caption: "Instagram Caption",
  blog_intro: "Blog Intro",
  cold_email: "Cold Email",
};

export const TONE_LABELS: Record<Tone, string> = {
  professional: "Professional",
  casual: "Casual",
  persuasive: "Persuasive",
  educational: "Educational",
  viral: "Viral",
  storytelling: "Storytelling",
};

export const LENGTH_LABELS: Record<ContentLength, string> = {
  short: "Short",
  medium: "Medium",
  long: "Long",
};

export const REFINE_MODE_LABELS: Record<RefineMode, string> = {
  make_shorter: "Make Shorter",
  make_more_engaging: "More Engaging",
  make_more_professional: "More Professional",
  add_stronger_hook: "Stronger Hook",
  improve_cta: "Improve CTA",
  convert_to_thread: "Convert to Thread",
  convert_to_linkedin: "Convert to LinkedIn",
};
