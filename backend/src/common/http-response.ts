import type { Response } from "express";

export function success<T>(response: Response, data: T, message = "success") {
  return response.status(200).json({
    code: 0,
    message,
    data
  });
}

export function failure(response: Response, status: number, code: number, message: string) {
  return response.status(status).json({
    code,
    message,
    data: null
  });
}
