import { Request, Response } from "express";
import { stylePresets } from "../data/stylePresets";

export function handleGetStyles(_req: Request, res: Response): void {
  res.status(200).json({ success: true, data: stylePresets });
}
