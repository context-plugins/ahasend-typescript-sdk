import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingPeriodSchema, type BillingPeriod } from "./billing-period.js";
import { parentInternalSchema, parentSchema, type Parent } from "./parent.js";
import {
  subAccountSubAccountUsageResponseInternalSchema,
  subAccountSubAccountUsageResponseSchema,
  type SubAccountSubAccountUsageResponse,
} from "./sub-account-sub-account-usage-response.js";
import {
  subAccountUsageBreakdownSubAccountUsageResponseInternalSchema,
  subAccountUsageBreakdownSubAccountUsageResponseSchema,
  type SubAccountUsageBreakdownSubAccountUsageResponse,
} from "./sub-account-usage-breakdown-sub-account-usage-response.js";
import {
  subAccountUsageBreakdownInternalSchema,
  subAccountUsageBreakdownSchema,
  type SubAccountUsageBreakdown,
} from "./sub-account-usage-breakdown.js";

export type SubAccountUsageResponse = {
  billingPeriod: BillingPeriod;
  /** Currency code used for cost allocation */
  currency: string;
  /** Method used to allocate the pooled parent invoice cost @default "proportional" */
  allocationMethod?: "proportional";
  /** Disclaimer explaining that allocated cost is not standalone sub-account pricing */
  allocationNote: string;
  parent: Parent;
  /** Per-sub-account usage and allocated cost */
  subAccounts: SubAccountSubAccountUsageResponse[];
  /**
   * Aggregated usage from sub accounts deleted during the period; still billed to the parent and
   * not identified individually
   */
  removedSubAccounts: SubAccountUsageBreakdownSubAccountUsageResponse;
  total: SubAccountUsageBreakdown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const subAccountUsageResponseProperties: s.Shape<SubAccountUsageResponse> = {
  billingPeriod: billingPeriodSchema,
  currency: s.string(),
  allocationMethod: s.defaulted(s.literal("proportional"), "proportional"),
  allocationNote: s.string(),
  parent: parentInternalSchema,
  subAccounts: s.array(s.lazy(() => subAccountSubAccountUsageResponseInternalSchema)),
  removedSubAccounts: subAccountUsageBreakdownSubAccountUsageResponseInternalSchema,
  total: subAccountUsageBreakdownInternalSchema,
  _keysMap: {
    billingPeriod: "billing_period",
    allocationMethod: "allocation_method",
    allocationNote: "allocation_note",
    subAccounts: "sub_accounts",
    removedSubAccounts: "removed_sub_accounts",
  },
};

export const subAccountUsageResponseInternalSchema: Schema<SubAccountUsageResponse> =
  s.object<SubAccountUsageResponse>(subAccountUsageResponseProperties, { additionalProperties: s.json() });

export const subAccountUsageResponseSchema: Schema<SubAccountUsageResponse> = s.lazySchema(() =>
  s.object<SubAccountUsageResponse>(
    {
      ...subAccountUsageResponseProperties,
      parent: parentSchema,
      subAccounts: s.array(s.lazy(() => subAccountSubAccountUsageResponseSchema)),
      removedSubAccounts: subAccountUsageBreakdownSubAccountUsageResponseSchema,
      total: subAccountUsageBreakdownSchema,
    },
    { additionalProperties: s.json() },
  ),
);
