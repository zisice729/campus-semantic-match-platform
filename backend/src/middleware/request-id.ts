import crypto from "node:crypto";
import type { NextFunction, Request, Response } from "express";

export function requestId(request: Request, response: Response, next: NextFunction) {
  const id = request.header("x-request-id") ?? "req_" + crypto.randomUUID();
  response.setHeader("x-request-id", id);
  next();
}
