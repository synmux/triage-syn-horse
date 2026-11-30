import { LinearError } from "./linear-error";

/** Linear is throttling us; `retryAt` is when it said to try again, if it did. */
export class LinearRateLimitError extends LinearError {
  override name = "LinearRateLimitError";
  readonly retryAt: Date | null;

  constructor(
    message: string,
    details: { retryAt: Date | null },
    options?: ErrorOptions
  ) {
    super(message, options);
    this.retryAt = details.retryAt;
  }
}
