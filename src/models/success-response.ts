import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuccessResponse = {
  /** Success message */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successResponseSchema: Schema<SuccessResponse> = s.object<SuccessResponse>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
