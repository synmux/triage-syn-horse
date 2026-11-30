/** An action failed, possibly leaving partial changes behind in Linear. */
export class ActionFailedError extends Error {
  override name = "ActionFailedError";
  /** True when no partial change was left behind in Linear. */
  readonly rolledBack: boolean;

  constructor(
    message: string,
    options: { cause: unknown; rolledBack: boolean }
  ) {
    super(message, { cause: options.cause });
    this.rolledBack = options.rolledBack;
  }
}
