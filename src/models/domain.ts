import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsRecordSchema, type DnsRecord } from "./dns-record.js";
import { sendingTypeDomainSchema, type SendingTypeDomain } from "./sending-type-domain.js";

export type Domain = {
  /** Object type identifier @default "domain" */
  object?: "domain";
  /** Unique identifier for the domain */
  id: string;
  /** When the domain was created */
  createdAt: Date;
  /** When the domain was last updated */
  updatedAt: Date;
  /** The domain name */
  domain: string;
  /** Account ID this domain belongs to */
  accountId: string;
  /** DNS records required for domain verification */
  dnsRecords: DnsRecord[];
  /** When DNS records were last checked */
  lastDnsCheckAt: Date | null;
  /** Whether all required DNS records are properly configured */
  dnsValid: boolean;
  /**
   * Custom tracking subdomain. Null means the account or product default is used. Applies to both
   * manual-DNS and managed-DNS domains.
   */
  trackingSubdomain: string | null;
  /**
   * Custom return-path subdomain. Null means the account or product default is used. Applies to
   * both manual-DNS and managed-DNS domains.
   */
  returnPathSubdomain: string | null;
  /**
   * Custom subscription management subdomain. Null means the account or product default is used.
   * Applies to both manual-DNS and managed-DNS domains.
   */
  subscriptionSubdomain: string | null;
  /**
   * Custom media subdomain. Null means the account or product default is used. Applies to both
   * manual-DNS and managed-DNS domains.
   */
  mediaSubdomain: string | null;
  /**
   * Custom DKIM rotation interval in days. Null means the account default is used. Only supported
   * for managed DNS domains.
   */
  dkimRotationIntervalDays: number | null;
  /**
   * Per-domain DKIM selector override. Null means no per-domain override is set.
   *
   * This reports the configured per-domain override only, not the effective selector used for DKIM
   * signing. The effective selector is resolved separately and can differ — for example, a selector
   * locked after DNS verification takes precedence over this override.
   */
  dkimSelector: string | null;
  /** Whether the standby DKIM slot is ready for rotation. */
  rotationReady: boolean;
  /** Optional recipient address for delivery status notifications. */
  dsnRecipient: string | null;
  /**
   * The type of email that you send from the domain. The sending type affects your deliverability.
   * Marketing email from a transactional domain can get your account paused.
   */
  sendingType: SendingTypeDomain;
  /**
   * Whether sending from the domain is paused. While the domain is paused, new email from it is
   * refused, and you cannot delete or rename it. Your other domains continue to send.
   */
  paused: boolean;
  /** When sending from the domain was paused. Null when the domain is not paused. */
  pausedAt: Date | null;
  /**
   * The reason of the pause. Null when the domain is not paused.
   *
   * - `bounce_rate`: too many recent emails from the domain bounced.
   */
  pauseReason: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainSchema: Schema<Domain> = s.object<Domain>(
  {
    object: s.defaulted(s.literal("domain"), "domain"),
    id: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    domain: s.string(),
    accountId: s.string(),
    dnsRecords: s.array(s.lazy(() => dnsRecordSchema)),
    lastDnsCheckAt: s.nullable(s.dateTime()),
    dnsValid: s.boolean(),
    trackingSubdomain: s.nullable(s.string()),
    returnPathSubdomain: s.nullable(s.string()),
    subscriptionSubdomain: s.nullable(s.string()),
    mediaSubdomain: s.nullable(s.string()),
    dkimRotationIntervalDays: s.nullable(s.int()),
    dkimSelector: s.nullable(s.string()),
    rotationReady: s.boolean(),
    dsnRecipient: s.nullable(s.string()),
    sendingType: sendingTypeDomainSchema,
    paused: s.boolean(),
    pausedAt: s.nullable(s.dateTime()),
    pauseReason: s.nullable(s.string()),
    _keysMap: {
      createdAt: "created_at",
      updatedAt: "updated_at",
      accountId: "account_id",
      dnsRecords: "dns_records",
      lastDnsCheckAt: "last_dns_check_at",
      dnsValid: "dns_valid",
      trackingSubdomain: "tracking_subdomain",
      returnPathSubdomain: "return_path_subdomain",
      subscriptionSubdomain: "subscription_subdomain",
      mediaSubdomain: "media_subdomain",
      dkimRotationIntervalDays: "dkim_rotation_interval_days",
      dkimSelector: "dkim_selector",
      rotationReady: "rotation_ready",
      dsnRecipient: "dsn_recipient",
      sendingType: "sending_type",
      pausedAt: "paused_at",
      pauseReason: "pause_reason",
    },
  },
  { additionalProperties: s.json() },
);
