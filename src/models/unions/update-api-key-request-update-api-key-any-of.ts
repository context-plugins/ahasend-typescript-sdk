import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  updateApiKeyRequestUpdateApiKeyWithIpAllowListSchema,
  type UpdateApiKeyRequestUpdateApiKeyWithIpAllowList,
} from "../update-api-key-request-update-api-key-with-ip-allow-list.js";
import {
  updateApiKeyRequestUpdateApiKeySchema,
  type UpdateApiKeyRequestUpdateApiKey,
} from "../update-api-key-request-update-api-key.js";
import { updateApiKeyRequestSchema, type UpdateApiKeyRequest } from "../update-api-key-request.js";

/**
 * At least one non-null field must be provided, and at least one provided value must differ from
 * the current value. Omitted or null fields are left unchanged.
 */
export type UpdateApiKeyRequestUpdateApiKeyAnyOf =
  | UpdateApiKeyRequest
  | UpdateApiKeyRequestUpdateApiKey
  | UpdateApiKeyRequestUpdateApiKeyWithIpAllowList;

export const updateApiKeyRequestUpdateApiKeyAnyOfSchema: Schema<UpdateApiKeyRequestUpdateApiKeyAnyOf> =
  s.of<UpdateApiKeyRequestUpdateApiKeyAnyOf>(
    s.union([
      s.lazy(() => updateApiKeyRequestSchema),
      s.lazy(() => updateApiKeyRequestUpdateApiKeySchema),
      s.lazy(() => updateApiKeyRequestUpdateApiKeyWithIpAllowListSchema),
    ]),
  );
