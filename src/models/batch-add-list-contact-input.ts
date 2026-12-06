import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Names exactly one of `email` or `id`; a null names neither. No contact is created here.
 *
 * None of that is a request-level rejection, which is why it is stated here rather than constrained
 * above: an entry that names neither identifier, names both, or carries any other property is
 * reported `invalid` at its own position inside a 200, and one naming nobody in this account is
 * reported `not_found`.
 */
export type BatchAddListContactInput = {
  /** Contact email; trimmed and lowercased before duplicates are counted */
  email?: string | null;
  /** Contact ID */
  id?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const batchAddListContactInputProperties: s.Shape<BatchAddListContactInput> = {
  email: s.optionalNullable(s.string()),
  id: s.optionalNullable(s.string()),
};

export const batchAddListContactInputInternalSchema: Schema<BatchAddListContactInput> =
  s.object<BatchAddListContactInput>(batchAddListContactInputProperties, { additionalProperties: s.json() });

export const batchAddListContactInputSchema: Schema<BatchAddListContactInput> = s.lazySchema(() =>
  s.object<BatchAddListContactInput>(
    {
      ...batchAddListContactInputProperties,
      email: s.optionalNullable(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
