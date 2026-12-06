import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** The writable list projection. A property that is not writable is rejected with 400 naming it. */
export type CreateContactListRequest = {
  /**
   * Trimmed before it is measured and stored. The bound counts characters rather than bytes, and a
   * name that is empty after trimming is rejected.
   */
  name: string;
  /**
   * Trimmed before it is measured and stored. The bound counts characters rather than bytes. Null
   * and omission both store an empty description.
   */
  description?: string | null;
  /**
   * Each tag is trimmed, empty tags are dropped, and duplicates are collapsed; at most 50 tags may
   * survive that normalization. A null element is rejected rather than read as an empty string.
   * Null and omission both store an empty array.
   */
  tags?: string[] | null;
};

const createContactListRequestProperties: s.Shape<CreateContactListRequest> = {
  name: s.string(),
  description: s.optionalNullable(s.string()),
  tags: s.optionalNullable(s.array(s.string())),
};

export const createContactListRequestInternalSchema: Schema<CreateContactListRequest> =
  s.object<CreateContactListRequest>(createContactListRequestProperties);

export const createContactListRequestSchema: Schema<CreateContactListRequest> = s.lazySchema(() =>
  s.object<CreateContactListRequest>({
    ...createContactListRequestProperties,
    name: s.string().check(s.minLength(1), s.maxLength(255)),
    description: s.optionalNullable(s.string().check(s.maxLength(1000))),
  }),
);
