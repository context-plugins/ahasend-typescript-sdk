import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * A partial list update. An omitted or null property leaves the stored value unchanged; a present
 * `tags` array replaces the stored tags, and an empty one clears them. A property that is not
 * writable is rejected with 400 naming it.
 */
export type UpdateContactListRequest = {
  /**
   * Trimmed before it is measured and stored, exactly as on create. The bound counts characters
   * rather than bytes, and a name that is empty after trimming is rejected.
   */
  name?: string | null;
  /** Trimmed and bounded exactly as on create. */
  description?: string | null;
  /** Normalized and bounded exactly as on create. */
  tags?: string[] | null;
};

const updateContactListRequestProperties: s.Shape<UpdateContactListRequest> = {
  name: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  tags: s.optionalNullable(s.array(s.string())),
};

export const updateContactListRequestInternalSchema: Schema<UpdateContactListRequest> =
  s.object<UpdateContactListRequest>(updateContactListRequestProperties);

export const updateContactListRequestSchema: Schema<UpdateContactListRequest> = s.lazySchema(() =>
  s.object<UpdateContactListRequest>({
    ...updateContactListRequestProperties,
    name: s.optionalNullable(s.string().check(s.minLength(1), s.maxLength(255))),
    description: s.optionalNullable(s.string().check(s.maxLength(1000))),
  }),
);
