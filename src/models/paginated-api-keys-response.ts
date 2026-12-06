import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiKeySchema, type ApiKey } from "./api-key.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";

export type PaginatedApiKeysResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of API keys */
  data: ApiKey[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginatedApiKeysResponseSchema: Schema<PaginatedApiKeysResponse> =
  s.object<PaginatedApiKeysResponse>(
    {
      object: s.defaulted(s.literal("list"), "list"),
      data: s.array(s.lazy(() => apiKeySchema)),
      pagination: paginationInfoSchema,
    },
    { additionalProperties: s.json() },
  );
