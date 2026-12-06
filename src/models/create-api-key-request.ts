import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateApiKeyRequest = {
  /** Human-readable label for the API key; must not be empty */
  label: string;
  /** Array of scope strings to grant to this API key */
  scopes: string[];
  /**
   * Optional list of source IPs allowed to authenticate with this key. Each entry is a CIDR block
   * (e.g. `203.0.113.0/24`) or a bare IPv4/IPv6 address (stored as a `/32` or `/128`). Entries are
   * canonicalized (host bits are masked) and de-duplicated. The allow-all prefixes `0.0.0.0/0` and
   * `::/0` are rejected, and at most 100 entries are allowed after de-duplication. Omit the field
   * or pass an empty array to leave the key usable from any IP.
   */
  ipAllowList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createApiKeyRequestProperties: s.Shape<CreateApiKeyRequest> = {
  label: s.string(),
  scopes: s.array(s.string()),
  ipAllowList: s.optional(s.array(s.string())),
  _keysMap: {
    ipAllowList: "ip_allow_list",
  },
};

export const createApiKeyRequestInternalSchema: Schema<CreateApiKeyRequest> = s.object<CreateApiKeyRequest>(
  createApiKeyRequestProperties,
  { additionalProperties: s.json() },
);

export const createApiKeyRequestSchema: Schema<CreateApiKeyRequest> = s.lazySchema(() =>
  s.object<CreateApiKeyRequest>(
    {
      ...createApiKeyRequestProperties,
      label: s.string().check(s.minLength(1), s.maxLength(255)),
      scopes: s.array(s.string()).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
