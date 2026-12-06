import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApiKeyRequestUpdateApiKeyWithIpAllowList = {
  ipAllowList: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApiKeyRequestUpdateApiKeyWithIpAllowListSchema: Schema<UpdateApiKeyRequestUpdateApiKeyWithIpAllowList> =
  s.object<UpdateApiKeyRequestUpdateApiKeyWithIpAllowList>(
    {
      ipAllowList: s.array(s.unknown()),
      _keysMap: {
        ipAllowList: "ip_allow_list",
      },
    },
    { additionalProperties: s.json() },
  );
