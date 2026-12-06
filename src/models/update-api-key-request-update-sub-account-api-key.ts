import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApiKeyRequestUpdateSubAccountApiKey = {
  scopes: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApiKeyRequestUpdateSubAccountApiKeySchema: Schema<UpdateApiKeyRequestUpdateSubAccountApiKey> =
  s.object<UpdateApiKeyRequestUpdateSubAccountApiKey>(
    {
      scopes: s.array(s.unknown()),
    },
    { additionalProperties: s.json() },
  );
