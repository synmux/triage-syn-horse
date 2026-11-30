/** Base class so callers can tell Linear failures from programming errors. */
export class LinearError extends Error {
  override name = "LinearError";
}
