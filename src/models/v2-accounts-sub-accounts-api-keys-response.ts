import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiKeyScopeSchema, type ApiKeyScope } from "./api-key-scope.js";

export type V2AccountsSubAccountsApiKeysResponse = {
  /** Object type identifier @default "api_key" */
  object?: "api_key";
  /** Unique identifier for the API key */
  id: string;
  /** When the API key was created */
  createdAt: Date;
  /** When the API key was last updated */
  updatedAt: Date;
  /** When the API key was last used (updates every 5-10 minutes) */
  lastUsedAt: Date | null;
  /** Account ID this API key belongs to */
  accountId: string;
  /** Human-readable label for the API key */
  label: string;
  /** Public portion of the API key */
  publicKey: string;
  /** Scopes granted to this API key */
  scopes: ApiKeyScope[];
  /**
   * Source IPs allowed to authenticate with this API key, as canonical CIDR blocks (a bare address
   * is stored as a `/32` for IPv4 or `/128` for IPv6). Always present; an empty array means the key
   * may be used from any source IP. When non-empty, an authenticated request whose client IP is not
   * covered by an entry is rejected with HTTP 403 on every v2 endpoint, regardless of the key's
   * scopes.
   */
  ipAllowList: string[];
  /**
   * One-time secret key. Store it immediately. Exact successful idempotent replays return the same
   * secret during the 5-minute encrypted replay window.
   */
  secretKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2AccountsSubAccountsApiKeysResponseSchema: Schema<V2AccountsSubAccountsApiKeysResponse> =
  s.object<V2AccountsSubAccountsApiKeysResponse>(
    {
      object: s.defaulted(s.literal("api_key"), "api_key"),
      id: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      lastUsedAt: s.nullable(s.dateTime()),
      accountId: s.string(),
      label: s.string(),
      publicKey: s.string(),
      scopes: s.array(s.lazy(() => apiKeyScopeSchema)),
      ipAllowList: s.array(s.string()),
      secretKey: s.string(),
      _keysMap: {
        createdAt: "created_at",
        updatedAt: "updated_at",
        lastUsedAt: "last_used_at",
        accountId: "account_id",
        publicKey: "public_key",
        ipAllowList: "ip_allow_list",
        secretKey: "secret_key",
      },
    },
    { additionalProperties: s.json() },
  );
