import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Retention = {
  /** Number of days to retain metadata */
  metadata?: number | null;
  /** Number of days to retain data */
  data?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const retentionProperties: s.Shape<Retention> = {
  metadata: s.optionalNullable(s.int()),
  data: s.optionalNullable(s.int()),
};

export const retentionInternalSchema: Schema<Retention> = s.object<Retention>(retentionProperties, {
  additionalProperties: s.json(),
});

export const retentionSchema: Schema<Retention> = s.lazySchema(() =>
  s.object<Retention>(
    {
      ...retentionProperties,
      metadata: s.optionalNullable(s.int().check(s.gte(1), s.lte(30))),
      data: s.optionalNullable(s.int().check(s.gte(0), s.lte(30))),
    },
    { additionalProperties: s.json() },
  ),
);
