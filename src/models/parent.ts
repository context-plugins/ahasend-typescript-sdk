import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Parent = {
  /** Account ID for this usage bucket */
  accountId: string;
  /** Sub account name when this bucket is for a sub account */
  name?: string;
  /** Number of received messages in the billing period */
  receptionCount: number;
  /** Proportional allocated cost for this usage bucket */
  allocatedCost: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const parentProperties: s.Shape<Parent> = {
  accountId: s.string(),
  name: s.optional(s.string()),
  receptionCount: s.int(),
  allocatedCost: s.float64(),
  _keysMap: {
    accountId: "account_id",
    receptionCount: "reception_count",
    allocatedCost: "allocated_cost",
  },
};

export const parentInternalSchema: Schema<Parent> = s.object<Parent>(parentProperties, {
  additionalProperties: s.json(),
});

export const parentSchema: Schema<Parent> = s.lazySchema(() =>
  s.object<Parent>(
    {
      ...parentProperties,
      receptionCount: s.int().check(s.gte(0)),
      allocatedCost: s.float64().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
