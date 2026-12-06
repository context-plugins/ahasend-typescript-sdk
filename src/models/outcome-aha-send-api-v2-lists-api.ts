import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `added` created the membership, `already_member` found one and left it untouched whatever its
 * status, `not_found` matched no contact in this account, and `invalid` was decidable from the
 * payload alone.
 */
export const OutcomeAhaSendApiV2ListsApi = {
  Added: "added",
  AlreadyMember: "already_member",
  NotFound: "not_found",
  Invalid: "invalid",
} as const;
export type OutcomeAhaSendApiV2ListsApi =
  | (typeof OutcomeAhaSendApiV2ListsApi)[keyof typeof OutcomeAhaSendApiV2ListsApi]
  | (string & {});

export const outcomeAhaSendApiV2ListsApiSchema: EnumSchema<OutcomeAhaSendApiV2ListsApi> =
  s.enumOf<OutcomeAhaSendApiV2ListsApi>(OutcomeAhaSendApiV2ListsApi);
