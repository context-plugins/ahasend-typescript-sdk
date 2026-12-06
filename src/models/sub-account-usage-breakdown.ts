import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubAccountUsageBreakdown = {
  /** Account ID for this usage bucket */
  accountId?: string;
  /** Sub account name when this bucket is for a sub account */
  name?: string;
  /** Number of received messages in the billing period */
  receptionCount: number;
  /** Proportional allocated cost for this usage bucket */
  allocatedCost: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const subAccountUsageBreakdownProperties: s.Shape<SubAccountUsageBreakdown> = {
  accountId: s.optional(s.string()),
  name: s.optional(s.string()),
  receptionCount: s.int(),
  allocatedCost: s.float64(),
  _keysMap: {
    accountId: "account_id",
    receptionCount: "reception_count",
    allocatedCost: "allocated_cost",
  },
};

export const subAccountUsageBreakdownInternalSchema: Schema<SubAccountUsageBreakdown> =
  s.object<SubAccountUsageBreakdown>(subAccountUsageBreakdownProperties, { additionalProperties: s.json() });

export const subAccountUsageBreakdownSchema: Schema<SubAccountUsageBreakdown> = s.lazySchema(() =>
  s.object<SubAccountUsageBreakdown>(
    {
      ...subAccountUsageBreakdownProperties,
      receptionCount: s.int().check(s.gte(0)),
      allocatedCost: s.float64().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
