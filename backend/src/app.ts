import express from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";
import { z } from "zod";

const app = express();

app.use(helmet());
app.use(express.json({ limit: "1mb" }));
app.use(pinoHttp());

const healthRequestSchema = z.object({}).passthrough();

app.post("/api/v1/system/health", (request, response) => {
  healthRequestSchema.parse(request.body ?? {});

  response.status(200).json({
    code: 0,
    message: "success",
    data: {
      service: "campus-semantic-match-backend",
      status: "UP"
    }
  });
});

app.use((request, response) => {
  response.status(404).json({
    code: 40400,
    message: "接口不存在",
    data: null
  });
});

app.use((error: unknown, request: express.Request, response: express.Response, next: express.NextFunction) => {
  request.log.error(error);

  if (response.headersSent) {
    next(error);
    return;
  }

  response.status(500).json({
    code: 50000,
    message: "服务器内部错误",
    data: null
  });
});

export default app;
