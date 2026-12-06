import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** User role in the account */
export const Role = {
  Administrator: "Administrator",
  Developer: "Developer",
  Analyst: "Analyst",
  BillingManager: "Billing Manager",
} as const;
export type Role = (typeof Role)[keyof typeof Role] | (string & {});

export const roleSchema: EnumSchema<Role> = s.enumOf<Role>(Role);
