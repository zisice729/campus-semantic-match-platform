import express from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";
import systemRouter from "./routes/system.routes";
import { requestId } from "./middleware/request-id";
import { errorHandler } from "./middleware/error-handler";

const app = express();

app.use(helmet());
app.use(express.json({ limit: "1mb" }));
app.use(requestId);
app.use(pinoHttp());

app.use("/api/v1/system", systemRouter);

app.use((request, response) => {
  response.status(404).json({
    code: 40400,
    message: "接口不存在",
    data: null
  });
});

app.use(errorHandler);

export default app;
