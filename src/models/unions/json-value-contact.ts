import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Any recursively nested JSON value stored in a contact attribute */
export type JsonValueContact = unknown;

export const jsonValueContactSchema: Schema<JsonValueContact> = s.of<JsonValueContact>(
  s.union([s.boolean(), s.string(), s.float64(), s.unknown()]),
);
