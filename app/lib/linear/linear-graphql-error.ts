import { LinearError } from "./linear-error";

/** Linear answered with GraphQL errors (bad input, missing entity, conflicts). */
export class LinearGraphQLError extends LinearError {
  override name = "LinearGraphQLError";
  /** Linear's `extensions.code`, for example `INPUT_ERROR`. */
  readonly code: string | null;
  /** Linear's `extensions.userPresentableMessage`, safe to show as-is. */
  readonly userMessage: string | null;

  constructor(
    message: string,
    details: { code: string | null; userMessage: string | null },
    options?: ErrorOptions
  ) {
    super(message, options);
    this.code = details.code;
    this.userMessage = details.userMessage;
  }
}
