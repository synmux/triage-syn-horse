/** Linear answered but reported `success: false`. */
export class MutationNotConfirmedError extends Error {
  override name = "MutationNotConfirmedError";

  constructor() {
    super("Linear did not confirm the change");
  }
}
