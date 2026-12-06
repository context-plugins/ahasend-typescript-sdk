import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sendingTypeSchema, type SendingType } from "./sending-type.js";

export type UpdateDomainRequest = {
  /**
   * Optional custom tracking subdomain. Omit to leave the current value unchanged. Applies to both
   * manual-DNS and managed-DNS domains.
   */
  trackingSubdomain?: string;
  /**
   * Optional custom return-path subdomain. Omit to leave the current value unchanged. Applies to
   * both manual-DNS and managed-DNS domains.
   */
  returnPathSubdomain?: string;
  /**
   * Optional custom subscription management subdomain. Omit to leave the current value unchanged.
   * Applies to both manual-DNS and managed-DNS domains.
   */
  subscriptionSubdomain?: string;
  /**
   * Optional custom media subdomain. Omit to leave the current value unchanged. Applies to both
   * manual-DNS and managed-DNS domains.
   */
  mediaSubdomain?: string;
  /**
   * Optional custom DKIM rotation interval in days. Omit to leave the current value unchanged. Only
   * supported for managed DNS domains on eligible plans.
   */
  dkimRotationIntervalDays?: number;
  /**
   * Optional custom DKIM selector for the domain. Omit or send null to leave the current value
   * unchanged; send an empty or whitespace-only string to clear the override and revert to the
   * default selector. The value is trimmed before it is interpreted, so whitespace-only input
   * clears the override just like an empty string.
   *
   * When provided, it is normalized to lowercase and must be a single DNS label: 1-62 characters
   * using lowercase letters, numbers, and hyphens only, without a leading or trailing hyphen. It
   * cannot be changed once the selector locks after DNS verification or while a DKIM key rotation
   * is in progress.
   *
   * **Note:** This parameter is only supported on [Platform Partner](https://ahasend.com/partners)
   * accounts.
   */
  dkimSelector?: string | null;
  /**
   * The type of email that you send from the domain. Omit to leave the current value unchanged.
   * Null and empty values are refused. A change applies to new messages in a maximum of five
   * minutes.
   */
  sendingType?: SendingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDomainRequestSchema: Schema<UpdateDomainRequest> = s.object<UpdateDomainRequest>(
  {
    trackingSubdomain: s.optional(s.string()),
    returnPathSubdomain: s.optional(s.string()),
    subscriptionSubdomain: s.optional(s.string()),
    mediaSubdomain: s.optional(s.string()),
    dkimRotationIntervalDays: s.optional(s.int()),
    dkimSelector: s.optionalNullable(s.string()),
    sendingType: s.optional(s.lazy(() => sendingTypeSchema)),
    _keysMap: {
      trackingSubdomain: "tracking_subdomain",
      returnPathSubdomain: "return_path_subdomain",
      subscriptionSubdomain: "subscription_subdomain",
      mediaSubdomain: "media_subdomain",
      dkimRotationIntervalDays: "dkim_rotation_interval_days",
      dkimSelector: "dkim_selector",
      sendingType: "sending_type",
    },
  },
  { additionalProperties: s.json() },
);
