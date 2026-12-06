import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSubAccountRequestUpdateSubAccount = {
  website: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSubAccountRequestUpdateSubAccountSchema: Schema<UpdateSubAccountRequestUpdateSubAccount> =
  s.object<UpdateSubAccountRequestUpdateSubAccount>(
    {
      website: s.string(),
    },
    { additionalProperties: s.json() },
  );
