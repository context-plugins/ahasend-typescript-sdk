import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sendingTypeCreateDomainRequestSchema,
  type SendingTypeCreateDomainRequest,
} from "./sending-type-create-domain-request.js";

export type CreateDomainRequest = {
  /** Fully qualified domain name */
  domain: string;
  /**
   * DKIM Private Key for the domain. Only RSA keys with a minimum key size of 1024 bits are
   * supported.
   *
   * **Note:** This parameter is only supported on [Platform Partner](https://ahasend.com/partners)
   * accounts.
   *
   * <Note>Key size of at least 1024 bits is supported; 2048 bit keys are strongly recommended for
   * improved security.</Note>
   */
  dkimPrivateKey?: string;
  /**
   * Optional custom tracking subdomain. Omit to use the default on create. Applies to both
   * manual-DNS and managed-DNS domains.
   */
  trackingSubdomain?: string;
  /**
   * Optional custom return-path subdomain. Omit to use the default on create. Applies to both
   * manual-DNS and managed-DNS domains.
   */
  returnPathSubdomain?: string;
  /**
   * Optional custom subscription management subdomain. Omit to use the default on create. Applies
   * to both manual-DNS and managed-DNS domains.
   */
  subscriptionSubdomain?: string;
  /**
   * Optional custom media subdomain. Omit to use the default on create. Applies to both manual-DNS
   * and managed-DNS domains.
   */
  mediaSubdomain?: string;
  /**
   * Optional custom DKIM rotation interval in days. Only supported for managed DNS domains on
   * eligible plans.
   */
  dkimRotationIntervalDays?: number;
  /**
   * Optional custom DKIM selector for the domain. Omit, send null, or send an empty or
   * whitespace-only string to use the default selector (no per-domain override); the value is
   * trimmed before it is interpreted, so whitespace-only input is treated as empty.
   *
   * When provided, it is normalized to lowercase and must be a single DNS label: 1-62 characters
   * using lowercase letters, numbers, and hyphens only, without a leading or trailing hyphen.
   *
   * **Note:** This parameter is only supported on [Platform Partner](https://ahasend.com/partners)
   * accounts.
   */
  dkimSelector?: string | null;
  /**
   * The type of email that you send from the domain. Omit to create a transactional domain. Null
   * and empty values are refused.
   */
  sendingType?: SendingTypeCreateDomainRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createDomainRequestProperties: s.Shape<CreateDomainRequest> = {
  domain: s.string(),
  dkimPrivateKey: s.optional(s.string()),
  trackingSubdomain: s.optional(s.string()),
  returnPathSubdomain: s.optional(s.string()),
  subscriptionSubdomain: s.optional(s.string()),
  mediaSubdomain: s.optional(s.string()),
  dkimRotationIntervalDays: s.optional(s.int()),
  dkimSelector: s.optionalNullable(s.string()),
  sendingType: s.optional(s.lazy(() => sendingTypeCreateDomainRequestSchema)),
  _keysMap: {
    dkimPrivateKey: "dkim_private_key",
    trackingSubdomain: "tracking_subdomain",
    returnPathSubdomain: "return_path_subdomain",
    subscriptionSubdomain: "subscription_subdomain",
    mediaSubdomain: "media_subdomain",
    dkimRotationIntervalDays: "dkim_rotation_interval_days",
    dkimSelector: "dkim_selector",
    sendingType: "sending_type",
  },
};

export const createDomainRequestInternalSchema: Schema<CreateDomainRequest> = s.object<CreateDomainRequest>(
  createDomainRequestProperties,
  { additionalProperties: s.json() },
);

export const createDomainRequestSchema: Schema<CreateDomainRequest> = s.lazySchema(() =>
  s.object<CreateDomainRequest>(
    {
      ...createDomainRequestProperties,
      domain: s.string().check(s.hostname()),
    },
    { additionalProperties: s.json() },
  ),
);
