import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Retention settings for the message, overrides default account settings */
export type RetentionVariantAmmcmx = {
  /** Number of days to retain metadata */
  metadata?: number | null;
  /** Number of days to retain data */
  data?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const retentionVariantAmmcmxProperties: s.Shape<RetentionVariantAmmcmx> = {
  metadata: s.optionalNullable(s.int()),
  data: s.optionalNullable(s.int()),
};

export const retentionVariantAmmcmxInternalSchema: Schema<RetentionVariantAmmcmx> =
  s.object<RetentionVariantAmmcmx>(retentionVariantAmmcmxProperties, { additionalProperties: s.json() });

export const retentionVariantAmmcmxSchema: Schema<RetentionVariantAmmcmx> = s.lazySchema(() =>
  s.object<RetentionVariantAmmcmx>(
    {
      ...retentionVariantAmmcmxProperties,
      metadata: s.optionalNullable(s.int().check(s.gte(1), s.lte(30))),
      data: s.optionalNullable(s.int().check(s.gte(0), s.lte(30))),
    },
    { additionalProperties: s.json() },
  ),
);
