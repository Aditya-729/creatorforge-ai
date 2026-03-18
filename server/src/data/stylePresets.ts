import { StylePreset } from "../types";

export const stylePresets: StylePreset[] = [
  {
    id: "alex-hormozi-inspired",
    name: "Alex Hormozi Inspired",
    description:
      "Bold hooks, direct language, high clarity, punchy structure, business-growth tone. No fluff, maximum value density.",
    traits: ["bold", "direct", "high-clarity", "short-sentences", "value-dense"],
    recommendedContentTypes: ["linkedin_post", "youtube_script", "twitter_thread"],
    promptInstructions:
      "Use strong bold hooks that challenge assumptions. Write in short, punchy sentences. Lead with the most valuable insight immediately. Use numbered lists and frameworks. End with a direct, no-nonsense CTA. Avoid filler words. Every sentence must earn its place.",
    hookAggressiveness: "extreme",
    sentenceLength: "short",
    clarityLevel: "simple",
    storytellingIntensity: "light",
    ctaStyle: "direct",
    energyLevel: "high",
    idealUseCase: "Business growth content, offers, frameworks, and contrarian takes",
  },
  {
    id: "ali-abdaal-inspired",
    name: "Ali Abdaal Inspired",
    description:
      "Evidence-based, warm, educational tone. Structured with clear takeaways, relatable examples, and a friendly academic voice.",
    traits: ["educational", "warm", "structured", "evidence-based", "relatable"],
    recommendedContentTypes: ["youtube_script", "blog_intro", "linkedin_post"],
    promptInstructions:
      "Open with a relatable question or scenario. Use a warm, conversational academic tone. Back claims with evidence or personal experience. Structure content with clear sections and takeaways. Use 'you' frequently to stay personal. End with an encouraging, low-pressure CTA.",
    hookAggressiveness: "medium",
    sentenceLength: "medium",
    clarityLevel: "moderate",
    storytellingIntensity: "moderate",
    ctaStyle: "soft",
    energyLevel: "moderate",
    idealUseCase: "Educational content, productivity, self-improvement, study tips",
  },
  {
    id: "mrbeast-energy-inspired",
    name: "MrBeast Energy Inspired",
    description:
      "High-energy, fast-paced, excitement-driven. Immediate hooks, big stakes framing, and relentless forward momentum.",
    traits: ["high-energy", "fast-paced", "exciting", "big-stakes", "momentum"],
    recommendedContentTypes: ["youtube_script", "instagram_caption", "twitter_thread"],
    promptInstructions:
      "Open with the most exciting, high-stakes element immediately. Use short, punchy sentences that create momentum. Build excitement through escalation. Use active verbs and vivid language. Keep energy levels electric throughout. End with a cliffhanger or massive payoff statement.",
    hookAggressiveness: "extreme",
    sentenceLength: "short",
    clarityLevel: "simple",
    storytellingIntensity: "heavy",
    ctaStyle: "urgent",
    energyLevel: "electric",
    idealUseCase: "Entertainment content, challenges, viral campaigns, product launches",
  },
  {
    id: "justin-welsh-inspired",
    name: "Justin Welsh Inspired",
    description:
      "Minimalist, one-idea-per-post philosophy. Clean formatting, personal story-driven, solopreneur-focused insights.",
    traits: ["minimalist", "personal", "one-idea", "clean", "solopreneur"],
    recommendedContentTypes: ["linkedin_post", "twitter_thread"],
    promptInstructions:
      "Focus on exactly one idea. Open with a short, punchy personal observation or story. Use very short paragraphs — often one sentence each. Build to a single clear insight. Avoid jargon. Make it feel like a personal journal entry that happens to be brilliant. End with a simple, reflective question or soft CTA.",
    hookAggressiveness: "medium",
    sentenceLength: "short",
    clarityLevel: "simple",
    storytellingIntensity: "moderate",
    ctaStyle: "question",
    energyLevel: "calm",
    idealUseCase: "Solopreneur content, personal brand building, LinkedIn growth",
  },
  {
    id: "codie-sanchez-inspired",
    name: "Codie Sanchez Inspired",
    description:
      "Contrarian, business-savvy, data-backed. Challenges conventional wisdom with sharp insights and actionable frameworks.",
    traits: ["contrarian", "data-backed", "sharp", "actionable", "business-savvy"],
    recommendedContentTypes: ["linkedin_post", "twitter_thread", "youtube_script"],
    promptInstructions:
      "Open with a contrarian statement that challenges what most people believe. Back it up with data, numbers, or a specific example. Use a 'most people think X, but actually Y' structure. Provide a clear, actionable framework. Write with confidence and authority. End with a bold, direct CTA.",
    hookAggressiveness: "high",
    sentenceLength: "varied",
    clarityLevel: "moderate",
    storytellingIntensity: "light",
    ctaStyle: "direct",
    energyLevel: "high",
    idealUseCase: "Business, investing, entrepreneurship, unconventional strategies",
  },
  {
    id: "storytelling-creator-inspired",
    name: "Storytelling Creator Inspired",
    description:
      "Narrative-first approach. Opens with a scene, builds tension, delivers insight through story arc with emotional resonance.",
    traits: ["narrative", "emotional", "scene-setting", "tension", "arc"],
    recommendedContentTypes: ["youtube_script", "blog_intro", "instagram_caption", "linkedin_post"],
    promptInstructions:
      "Open by dropping the reader into a specific scene or moment. Build tension through conflict or challenge. Use sensory details and emotional language. Structure as a mini story arc: setup, conflict, resolution, insight. The lesson should emerge naturally from the story, not be stated bluntly. End with an emotionally resonant closing line.",
    hookAggressiveness: "medium",
    sentenceLength: "varied",
    clarityLevel: "moderate",
    storytellingIntensity: "heavy",
    ctaStyle: "soft",
    energyLevel: "moderate",
    idealUseCase: "Personal brand, inspirational content, case studies, brand storytelling",
  },
  {
    id: "minimal-corporate-style",
    name: "Minimal Corporate Style",
    description:
      "Clean, professional, polished. Structured with executive-level clarity, no fluff, appropriate for B2B and enterprise audiences.",
    traits: ["professional", "structured", "executive", "polished", "b2b"],
    recommendedContentTypes: ["linkedin_post", "cold_email", "blog_intro"],
    promptInstructions:
      "Use formal but accessible language. Structure content with clear hierarchy. Lead with the business value or key insight. Use precise, specific language — avoid vague claims. Keep formatting clean and scannable. Avoid slang or casual language. End with a professional, low-pressure CTA appropriate for business contexts.",
    hookAggressiveness: "low",
    sentenceLength: "medium",
    clarityLevel: "moderate",
    storytellingIntensity: "none",
    ctaStyle: "soft",
    energyLevel: "calm",
    idealUseCase: "B2B content, executive communications, corporate LinkedIn, cold outreach",
  },
  {
    id: "viral-short-form-style",
    name: "Viral Short-Form Style",
    description:
      "Optimized for maximum shareability. Pattern interrupts, curiosity gaps, relatable hooks, and scroll-stopping formatting.",
    traits: ["viral", "shareable", "curiosity-gap", "pattern-interrupt", "relatable"],
    recommendedContentTypes: ["twitter_thread", "instagram_caption", "linkedin_post"],
    promptInstructions:
      "Open with a pattern interrupt or curiosity gap that demands attention. Use relatable, universal experiences as hooks. Keep sentences extremely short. Use line breaks aggressively for readability. Build to a surprising or counterintuitive insight. Make the content highly shareable by tapping into emotions: surprise, validation, or aspiration. End with a question that drives comments.",
    hookAggressiveness: "extreme",
    sentenceLength: "short",
    clarityLevel: "simple",
    storytellingIntensity: "light",
    ctaStyle: "question",
    energyLevel: "high",
    idealUseCase: "Social media growth, viral campaigns, audience building, engagement",
  },
];

export const getStyleById = (id: string): StylePreset | undefined =>
  stylePresets.find((s) => s.id === id);

export const getStyleIds = (): string[] => stylePresets.map((s) => s.id);
