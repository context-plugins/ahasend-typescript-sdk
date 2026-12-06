import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApiKeyRequest = {
  label: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApiKeyRequestSchema: Schema<UpdateApiKeyRequest> = s.object<UpdateApiKeyRequest>(
  {
    label: s.string(),
  },
  { additionalProperties: s.json() },
);
