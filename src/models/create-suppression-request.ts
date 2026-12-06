import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSuppressionRequest = {
  /** Email address to suppress */
  email: string;
  /** Domain for which to suppress the email */
  domain?: string;
  /** Reason for suppression */
  reason?: string;
  /** When the suppression expires (RFC3339 format) */
  expiresAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createSuppressionRequestProperties: s.Shape<CreateSuppressionRequest> = {
  email: s.string(),
  domain: s.optional(s.string()),
  reason: s.optional(s.string()),
  expiresAt: s.dateTime(),
  _keysMap: {
    expiresAt: "expires_at",
  },
};

export const createSuppressionRequestInternalSchema: Schema<CreateSuppressionRequest> =
  s.object<CreateSuppressionRequest>(createSuppressionRequestProperties, { additionalProperties: s.json() });

export const createSuppressionRequestSchema: Schema<CreateSuppressionRequest> = s.lazySchema(() =>
  s.object<CreateSuppressionRequest>(
    {
      ...createSuppressionRequestProperties,
      email: s.string().check(s.email()),
      domain: s.optional(s.string().check(s.hostname())),
      reason: s.optional(s.string().check(s.maxLength(255))),
    },
    { additionalProperties: s.json() },
  ),
);
