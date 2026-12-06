import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { contactInternalSchema, contactSchema, type Contact } from "./contact.js";
import { outcomeSchema, type Outcome } from "./outcome.js";

export type BatchContactResult = {
  position: number;
  /** Normalized input email, or empty when the input email was not a string */
  email: string;
  outcome: Outcome;
  /**
   * Public contact projection. Attribute reads are legacy-safe: values can contain null, booleans,
   * numbers, strings, arrays, or nested objects even though new writes accept only canonical
   * dashboard-defined values.
   */
  contact?: Contact;
  /** Caller-safe reason present only for failed records */
  reason?: string;
};

const batchContactResultProperties: s.Shape<BatchContactResult> = {
  position: s.int(),
  email: s.string(),
  outcome: outcomeSchema,
  contact: s.optional(s.lazy(() => contactInternalSchema)),
  reason: s.optional(s.string()),
};

export const batchContactResultInternalSchema: Schema<BatchContactResult> = s.object<BatchContactResult>(
  batchContactResultProperties,
);

export const batchContactResultSchema: Schema<BatchContactResult> = s.lazySchema(() =>
  s.object<BatchContactResult>({
    ...batchContactResultProperties,
    position: s.int().check(s.gte(0)),
    contact: s.optional(s.lazy(() => contactSchema)),
  }),
);
