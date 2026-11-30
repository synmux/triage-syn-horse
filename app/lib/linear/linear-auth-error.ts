import { LinearError } from "./linear-error";

/** The API key is missing, revoked or wrong. */
export class LinearAuthError extends LinearError {
  override name = "LinearAuthError";
}
