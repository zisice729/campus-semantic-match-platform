export class AppError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: number,
    message: string
  ) {
    super(message);
    this.name = "AppError";
  }
}
