export class AppError extends Error {
  constructor(message, { code = "APP_ERROR", status = 500 } = {}) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.status = status;
  }
}

export function isAppError(error) {
  return error instanceof AppError;
}
