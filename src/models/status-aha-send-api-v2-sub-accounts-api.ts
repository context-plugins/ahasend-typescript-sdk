import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current sub-account status */
export const StatusAhaSendApiV2SubAccountsApi = {
  Active: "active",
  Suspended: "suspended",
  ParentSuspended: "parent-suspended",
  Deleted: "deleted",
} as const;
export type StatusAhaSendApiV2SubAccountsApi =
  | (typeof StatusAhaSendApiV2SubAccountsApi)[keyof typeof StatusAhaSendApiV2SubAccountsApi]
  | (string & {});

export const statusAhaSendApiV2SubAccountsApiSchema: EnumSchema<StatusAhaSendApiV2SubAccountsApi> =
  s.enumOf<StatusAhaSendApiV2SubAccountsApi>(StatusAhaSendApiV2SubAccountsApi);
