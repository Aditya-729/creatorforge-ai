import { z } from "zod";
import { getStyleIds } from "../data/stylePresets";
import { Request, Response, NextFunction } from "express";
import { ValidationError } from "../utils/errors";

export const generateSchema = z.object({
  topic: z.string().min(3, "Topic must be at least 3 characters").max(500),
  contentType: z.enum([
    "youtube_script",
    "linkedin_post",
    "twitter_thread",
    "instagram_caption",
    "blog_intro",
    "cold_email",
  ]),
  tone: z.enum([
    "professional",
    "casual",
    "persuasive",
    "educational",
    "viral",
    "storytelling",
  ]),
  length: z.enum(["short", "medium", "long"]),
  creatorStyle: z
    .string()
    .optional()
    .refine(
      (val) => !val || getStyleIds().includes(val),
      { message: "Invalid creator style ID" }
    ),
  additionalContext: z.string().max(1000).optional(),
  targetAudience: z.string().max(200).optional(),
  platformGoal: z.string().max(200).optional(),
});

export const refineSchema = z.object({
  originalContent: z.string().min(10, "Content too short to refine").max(10000),
  refineMode: z.enum([
    "make_shorter",
    "make_more_engaging",
    "make_more_professional",
    "add_stronger_hook",
    "improve_cta",
    "convert_to_thread",
    "convert_to_linkedin",
  ]),
  creatorStyle: z
    .string()
    .optional()
    .refine(
      (val) => !val || getStyleIds().includes(val),
      { message: "Invalid creator style ID" }
    ),
});

export function validateBody<T>(schema: z.ZodSchema<T>) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const messages = result.error.errors.map((e) => `${e.path.join(".")}: ${e.message}`).join(", ");
      next(new ValidationError(`Validation failed: ${messages}`));
      return;
    }
    req.body = result.data;
    next();
  };
}
