import { Router } from "express";
import { z } from "zod";
import { success } from "../common/http-response";

const router = Router();
const healthRequestSchema = z.object({}).passthrough();

router.post("/health", (request, response) => {
  healthRequestSchema.parse(request.body ?? {});

  return success(response, {
    service: "campus-semantic-match-backend",
    status: "UP"
  });
});

export default router;
