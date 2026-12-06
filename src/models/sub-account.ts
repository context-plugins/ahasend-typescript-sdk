import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAhaSendApiV2SubAccountsApiSchema,
  type StatusAhaSendApiV2SubAccountsApi,
} from "./status-aha-send-api-v2-sub-accounts-api.js";

export type SubAccount = {
  /** Object type identifier @default "sub_account" */
  object?: "sub_account";
  /** Unique identifier for the sub account */
  id: string;
  /** Parent account ID */
  parentAccountId: string;
  /** When the sub account was created */
  createdAt: Date;
  /** Sub account name */
  name: string;
  /** Account website, stored as a bare domain such as `acme.com` */
  website: string;
  /** Current sub-account status */
  status: StatusAhaSendApiV2SubAccountsApi;
  /** Optional monthly cap; 0 means no cap */
  monthlyCredit: number;
  /** Number of domains owned by the sub account */
  domainCount: number;
  /** Number of direct members on the sub account */
  memberCount: number;
  /** Last recorded sub-account email activity */
  lastActivityAt: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const subAccountProperties: s.Shape<SubAccount> = {
  object: s.defaulted(s.literal("sub_account"), "sub_account"),
  id: s.string(),
  parentAccountId: s.string(),
  createdAt: s.dateTime(),
  name: s.string(),
  website: s.string(),
  status: statusAhaSendApiV2SubAccountsApiSchema,
  monthlyCredit: s.int(),
  domainCount: s.int(),
  memberCount: s.int(),
  lastActivityAt: s.nullable(s.dateTime()),
  _keysMap: {
    parentAccountId: "parent_account_id",
    createdAt: "created_at",
    monthlyCredit: "monthly_credit",
    domainCount: "domain_count",
    memberCount: "member_count",
    lastActivityAt: "last_activity_at",
  },
};

export const subAccountInternalSchema: Schema<SubAccount> = s.object<SubAccount>(subAccountProperties, {
  additionalProperties: s.json(),
});

export const subAccountSchema: Schema<SubAccount> = s.lazySchema(() =>
  s.object<SubAccount>(
    {
      ...subAccountProperties,
      website: s.string().check(s.maxLength(255)),
      monthlyCredit: s.int().check(s.gte(0)),
      domainCount: s.int().check(s.gte(0)),
      memberCount: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
