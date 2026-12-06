import "express";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: bigint;
        role: "USER" | "ADMIN";
      };
    }
  }
}

export {};
