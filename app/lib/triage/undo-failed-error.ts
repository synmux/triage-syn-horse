/** Undo failed; completed steps are tracked so a retry can resume safely. */
export class UndoFailedError extends Error {
  override name = "UndoFailedError";
  /** Undo steps that did complete; a retry resumes after them. */
  readonly completedSteps: number;

  constructor(
    message: string,
    options: { cause: unknown; completedSteps: number }
  ) {
    super(message, { cause: options.cause });
    this.completedSteps = options.completedSteps;
  }
}
