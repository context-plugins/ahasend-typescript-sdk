import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DnsRecord = {
  /** DNS record type (e.g., CNAME, TXT, MX) */
  type: string;
  /** Human-readable DNS record label */
  label?: string;
  /** DNS record host/name */
  host: string;
  /** DNS record content/value */
  content: string;
  /** Whether this DNS record is required for domain verification */
  required: boolean;
  /** Whether this DNS record has been propagated and verified */
  propagated: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsRecordSchema: Schema<DnsRecord> = s.object<DnsRecord>(
  {
    type: s.string(),
    label: s.optional(s.string()),
    host: s.string(),
    content: s.string(),
    required: s.boolean(),
    propagated: s.boolean(),
  },
  { additionalProperties: s.json() },
);
