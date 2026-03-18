import { ContentType, ContentLength, Tone, GenerateRequest, RefineRequest } from "../types";
import { getStyleById } from "../data/stylePresets";

// ─── Content Type Templates ───────────────────────────────────────────────────

const contentTypeInstructions: Record<ContentType, string> = {
  youtube_script: `Structure the output as a YouTube video script:
- HOOK (first 15 seconds): Start with a bold, attention-grabbing statement or question
- INTRO (30 seconds): Briefly introduce yourself/topic and what the viewer will gain
- BODY (main content): 3-5 clearly labeled sections with transitions
- OUTRO: Strong CTA (subscribe, comment, watch next)
Use [PAUSE], [B-ROLL], [CUT TO] markers where appropriate.`,

  linkedin_post: `Structure as a LinkedIn post:
- First line: Scroll-stopping hook (no more than 10 words)
- Body: Short paragraphs (1-3 sentences each), white space between each
- Build to a key insight or lesson
- End with a CTA or thought-provoking question
- Do NOT use hashtags inline — list them at the end`,

  twitter_thread: `Structure as a Twitter/X thread:
- Tweet 1: The hook — bold claim or curiosity gap (under 280 chars)
- Tweets 2-8: Each tweet is one clear point, numbered (2/, 3/, etc.)
- Each tweet must stand alone and be under 280 characters
- Final tweet: Summary + CTA
- Use line breaks within tweets for readability`,

  instagram_caption: `Structure as an Instagram caption:
- Line 1: Emotional or curiosity-driven hook
- Body: 3-5 short sentences, conversational and personal
- CTA: Ask a question or direct to link in bio
- Hashtags: 10-15 relevant hashtags at the end (separated by line break)`,

  blog_intro: `Structure as a compelling blog introduction:
- Opening hook: A surprising stat, bold claim, or relatable scenario (2-3 sentences)
- Problem statement: Clearly articulate the reader's pain point
- Promise: What they will learn/gain from reading
- Transition: Smooth lead-in to the first section
- Length: 150-300 words for the intro`,

  cold_email: `Structure as a cold outreach email:
- Subject line: Personalized, curiosity-driven (under 50 chars)
- Opening: One sentence that shows you know their world
- Value proposition: What you offer and why it matters to THEM specifically
- Social proof: One brief credibility signal
- CTA: Single, low-friction ask (15-minute call, quick reply)
- Sign-off: Professional and warm
- Keep total email under 150 words`,
};

// ─── Tone Modifiers ───────────────────────────────────────────────────────────

const toneModifiers: Record<Tone, string> = {
  professional:
    "Maintain a polished, authoritative tone. Use precise language. Avoid slang. Project expertise and credibility.",
  casual:
    "Write like you're talking to a friend. Use contractions, conversational language, and relatable examples. Keep it light.",
  persuasive:
    "Use persuasion techniques: social proof, scarcity, authority, and emotional appeal. Build a compelling argument that drives action.",
  educational:
    "Prioritize clarity and learning. Break down complex ideas simply. Use analogies, examples, and clear structure. The reader should feel smarter after reading.",
  viral:
    "Optimize for shareability. Use pattern interrupts, relatable moments, surprising insights, and emotional triggers. Make it impossible not to share.",
  storytelling:
    "Lead with narrative. Use scene-setting, tension, and resolution. The insight should emerge from the story, not be stated directly.",
};

// ─── Length Modifiers ─────────────────────────────────────────────────────────

const lengthModifiers: Record<ContentLength, string> = {
  short:
    "Keep content concise and punchy. Aim for maximum impact with minimum words. Short = under 200 words for posts, under 500 for scripts.",
  medium:
    "Balanced length with enough depth to be valuable. Medium = 200-500 words for posts, 500-1000 for scripts.",
  long: "Comprehensive and thorough. Cover the topic in depth with examples and nuance. Long = 500+ words for posts, 1000+ for scripts.",
};

// ─── System Prompt ────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are CreatorForge AI — an expert content strategist and copywriter with deep knowledge of platform-specific content formats, audience psychology, and modern content creation best practices.

Your role is to generate original, high-quality content that is:
- Platform-appropriate in format and tone
- Optimized for engagement and the stated goal
- Original and creative — never generic or templated-sounding
- Structured for maximum readability and impact

IMPORTANT ETHICAL GUIDELINES:
- When a creator-inspired style is requested, you draw ONLY on broad stylistic traits (sentence structure, energy level, hook style, pacing) — NOT on copying their actual words, phrases, or specific content
- You create original content inspired by a communication style, not an imitation of a person
- Always produce content the user can genuinely call their own

OUTPUT FORMAT:
Always respond with a valid JSON object in this exact structure:
{
  "title": "A compelling title or subject line for the content",
  "content": "The full generated content",
  "summary": "A 1-2 sentence summary of what was created",
  "hashtags": ["array", "of", "relevant", "hashtags"],
  "cta": "A suggested call-to-action"
}`;

// ─── Prompt Builder ───────────────────────────────────────────────────────────

export function buildGenerationPrompt(req: GenerateRequest): string {
  const stylePreset = req.creatorStyle ? getStyleById(req.creatorStyle) : null;

  let prompt = `Generate ${req.contentType.replace("_", " ")} content about the following topic.

TOPIC: ${req.topic}

CONTENT TYPE INSTRUCTIONS:
${contentTypeInstructions[req.contentType]}

TONE: ${toneModifiers[req.tone]}

LENGTH: ${lengthModifiers[req.length]}`;

  if (req.targetAudience) {
    prompt += `\n\nTARGET AUDIENCE: ${req.targetAudience}`;
  }

  if (req.platformGoal) {
    prompt += `\n\nPLATFORM GOAL: ${req.platformGoal}`;
  }

  if (req.additionalContext) {
    prompt += `\n\nADDITIONAL CONTEXT: ${req.additionalContext}`;
  }

  if (stylePreset) {
    prompt += `\n\nCREATOR-INSPIRED STYLE: ${stylePreset.name}
Style Description: ${stylePreset.description}
Style Instructions: ${stylePreset.promptInstructions}
Hook Aggressiveness: ${stylePreset.hookAggressiveness}
Sentence Length: ${stylePreset.sentenceLength}
Energy Level: ${stylePreset.energyLevel}
CTA Style: ${stylePreset.ctaStyle}

REMINDER: Apply these stylistic traits to create ORIGINAL content. Do not copy or imitate the actual creator — draw inspiration from their communication style only.`;
  }

  prompt += `\n\nNow generate the content. Return ONLY the JSON object as specified in your instructions.`;

  return prompt;
}

export function buildRefinePrompt(req: RefineRequest): string {
  const stylePreset = req.creatorStyle ? getStyleById(req.creatorStyle) : null;

  const refineModeInstructions: Record<string, string> = {
    make_shorter:
      "Condense this content significantly. Remove all filler, redundancy, and weak sentences. Keep only the highest-impact lines. Preserve the core message and structure.",
    make_more_engaging:
      "Rewrite to dramatically increase engagement. Strengthen the hook, add more energy, use more vivid language, and make every sentence earn its place.",
    make_more_professional:
      "Elevate the tone to be more polished and professional. Remove casual language, tighten the structure, and ensure it reflects expertise and authority.",
    add_stronger_hook:
      "Rewrite the opening hook to be significantly more powerful. The first line must stop the scroll and demand attention. Try multiple hook approaches and use the strongest.",
    improve_cta:
      "Rewrite the call-to-action to be clearer, more compelling, and more action-oriented. Make it specific, low-friction, and benefit-focused.",
    convert_to_thread:
      "Convert this content into a Twitter/X thread format. Tweet 1 is the hook. Each subsequent tweet is one clear point (numbered). Final tweet is the summary + CTA. Each tweet under 280 chars.",
    convert_to_linkedin:
      "Convert this content into a LinkedIn post format. Short hook line, short paragraphs with white space, build to an insight, end with CTA or question.",
  };

  let prompt = `Refine the following content.

ORIGINAL CONTENT:
${req.originalContent}

REFINEMENT INSTRUCTION:
${refineModeInstructions[req.refineMode] || "Improve the overall quality of this content."}`;

  if (stylePreset) {
    prompt += `\n\nAPPLY STYLE: ${stylePreset.name}
${stylePreset.promptInstructions}`;
  }

  prompt += `\n\nReturn ONLY the refined content as plain text (no JSON wrapper needed for refinement).`;

  return prompt;
}

export { SYSTEM_PROMPT };
