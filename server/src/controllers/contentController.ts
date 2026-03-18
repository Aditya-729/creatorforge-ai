import { Request, Response, NextFunction } from "express";
import { generateContent, refineContent } from "../services/contentService";
import { GenerateRequest, RefineRequest } from "../types";

export async function handleGenerate(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = await generateContent(req.body as GenerateRequest);
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function handleRefine(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = await refineContent(req.body as RefineRequest);
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}
