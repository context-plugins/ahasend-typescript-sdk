import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiKeyScope = {
  /** Unique identifier for the scope */
  id: string;
  /** When the scope was created */
  createdAt: Date;
  /** When the scope was last updated */
  updatedAt: Date;
  /** ID of the API key this scope belongs to */
  apiKeyId: string;
  /** The scope string */
  scope: string;
  /** Domain ID for domain-specific scopes; always present and null for non-domain scopes */
  domainId: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiKeyScopeSchema: Schema<ApiKeyScope> = s.object<ApiKeyScope>(
  {
    id: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    apiKeyId: s.string(),
    scope: s.string(),
    domainId: s.nullable(s.string()),
    _keysMap: {
      createdAt: "created_at",
      updatedAt: "updated_at",
      apiKeyId: "api_key_id",
      domainId: "domain_id",
    },
  },
  { additionalProperties: s.json() },
);
