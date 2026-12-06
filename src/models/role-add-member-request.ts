import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Role to assign to the user */
export const RoleAddMemberRequest = {
  Administrator: "Administrator",
  Developer: "Developer",
  Analyst: "Analyst",
  BillingManager: "Billing Manager",
} as const;
export type RoleAddMemberRequest =
  | (typeof RoleAddMemberRequest)[keyof typeof RoleAddMemberRequest]
  | (string & {});

export const roleAddMemberRequestSchema: EnumSchema<RoleAddMemberRequest> =
  s.enumOf<RoleAddMemberRequest>(RoleAddMemberRequest);
