import { LinearError } from "./linear-error";

/** Linear answered with an HTTP error and no usable GraphQL body. */
export class LinearHttpError extends LinearError {
  override name = "LinearHttpError";
  readonly status: number;

  constructor(status: number, options?: ErrorOptions) {
    super(`Linear returned HTTP ${status}`, options);
    this.status = status;
  }
}
