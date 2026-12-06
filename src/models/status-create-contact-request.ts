import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Defaults to `enabled` when omitted or null */
export const StatusCreateContactRequest = {
  Enabled: "enabled",
  Disabled: "disabled",
  Blocked: "blocked",
} as const;
export type StatusCreateContactRequest =
  | (typeof StatusCreateContactRequest)[keyof typeof StatusCreateContactRequest]
  | (string & {});

export const statusCreateContactRequestSchema: EnumSchema<StatusCreateContactRequest> =
  s.enumOf<StatusCreateContactRequest>(StatusCreateContactRequest);
