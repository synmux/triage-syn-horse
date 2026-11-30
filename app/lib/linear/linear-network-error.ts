import { LinearError } from "./linear-error";

/** The request never produced a response: offline, DNS, CORS, timeout. */
export class LinearNetworkError extends LinearError {
  override name = "LinearNetworkError";
}
