import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * A non-null contact attribute value. The account's declared attribute definition selects the
 * accepted member: `string` accepts a JSON string, `number` a finite JSON number, `boolean` a JSON
 * boolean, `date` a strict ISO `YYYY-MM-DD` string, and `timestamp` an RFC3339 string. The server
 * rejects values whose JSON type or format does not match that definition.
 */
export type CanonicalContactAttributeValue = string | Date | boolean | number;

export const canonicalContactAttributeValueSchema: Schema<CanonicalContactAttributeValue> =
  s.of<CanonicalContactAttributeValue>(
    s.union([s.dateOnly(), s.dateTime(), s.boolean(), s.string(), s.float64()]),
  );
