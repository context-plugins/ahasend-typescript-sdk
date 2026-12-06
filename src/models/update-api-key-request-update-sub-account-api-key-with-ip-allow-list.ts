import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApiKeyRequestUpdateSubAccountApiKeyWithIpAllowList = {
  ipAllowList: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApiKeyRequestUpdateSubAccountApiKeyWithIpAllowListSchema: Schema<UpdateApiKeyRequestUpdateSubAccountApiKeyWithIpAllowList> =
  s.object<UpdateApiKeyRequestUpdateSubAccountApiKeyWithIpAllowList>(
    {
      ipAllowList: s.array(s.unknown()),
      _keysMap: {
        ipAllowList: "ip_allow_list",
      },
    },
    { additionalProperties: s.json() },
  );
