/**
 * Typed errors for everything that can go wrong talking to Linear.
 *
 * The client maps every failure to one of these so callers can react to
 * the category (reconnect, back off, retry) and show `describeError()` to
 * the user. Messages never contain the API key.
 */

import { LinearAuthError } from "./linear-auth-error";
import { LinearGraphQLError } from "./linear-graphql-error";
import { LinearHttpError } from "./linear-http-error";
import { LinearNetworkError } from "./linear-network-error";
import { LinearRateLimitError } from "./linear-rate-limit-error";

export { LinearAuthError } from "./linear-auth-error";
export { LinearError } from "./linear-error";
export { LinearGraphQLError } from "./linear-graphql-error";
export { LinearHttpError } from "./linear-http-error";
export { LinearNetworkError } from "./linear-network-error";
export { LinearRateLimitError } from "./linear-rate-limit-error";

const clockTime = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
});

/** Turns any thrown value into one sentence suitable for a toast. */
export function describeError(error: unknown): string {
  if (error instanceof LinearAuthError) {
    return "Linear rejected your API key. Reconnect in Settings.";
  }
  if (error instanceof LinearRateLimitError) {
    return error.retryAt
      ? `Linear's rate limit was reached. Try again after ${clockTime.format(error.retryAt)}.`
      : "Linear's rate limit was reached. Try again in a minute.";
  }
  if (error instanceof LinearGraphQLError) {
    return error.userMessage ?? `Linear refused the request: ${error.message}`;
  }
  if (error instanceof LinearNetworkError) {
    return "Couldn't reach Linear. Check your connection and try again.";
  }
  if (error instanceof LinearHttpError) {
    return `Linear is having trouble (HTTP ${error.status}). Try again shortly.`;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return "Something went wrong.";
}
