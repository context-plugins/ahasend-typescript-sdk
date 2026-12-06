import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApiKeyRequestUpdateApiKey = {
  scopes: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApiKeyRequestUpdateApiKeySchema: Schema<UpdateApiKeyRequestUpdateApiKey> =
  s.object<UpdateApiKeyRequestUpdateApiKey>(
    {
      scopes: s.array(s.unknown()),
    },
    { additionalProperties: s.json() },
  );
