import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../common/app-error";

export const errorHandler: ErrorRequestHandler = (error, request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ZodError) {
    response.status(400).json({
      code: 40001,
      message: "请求参数校验失败",
      data: error.flatten()
    });
    return;
  }

  if (error instanceof AppError) {
    response.status(error.status).json({
      code: error.code,
      message: error.message,
      data: null
    });
    return;
  }

  request.log.error({ error }, "unhandled error");
  response.status(500).json({
    code: 50000,
    message: "服务器内部错误",
    data: null
  });
};
