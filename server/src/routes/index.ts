import { Router, Request, Response } from "express";
import { handleGenerate, handleRefine } from "../controllers/contentController";
import { handleGetStyles } from "../controllers/stylesController";
import { validateBody, generateSchema, refineSchema } from "../middleware/validate";
import { env } from "../config/env";

const router = Router();

router.get("/health", (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      status: "ok",
      provider: env.AI_PROVIDER,
      timestamp: new Date().toISOString(),
    },
  });
});

router.get("/styles", handleGetStyles);

router.post("/generate", validateBody(generateSchema), handleGenerate);

router.post("/refine", validateBody(refineSchema), handleRefine);

export default router;
