/** The issue changed after the action, so undoing could clobber that change. */
export class UndoConflictError extends Error {
  override name = "UndoConflictError";
}
