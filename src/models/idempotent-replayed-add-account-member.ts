import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayedAddAccountMember = {
  True: "true",
  False: "false",
} as const;
export type IdempotentReplayedAddAccountMember =
  | (typeof IdempotentReplayedAddAccountMember)[keyof typeof IdempotentReplayedAddAccountMember]
  | (string & {});

export const idempotentReplayedAddAccountMemberSchema: EnumSchema<IdempotentReplayedAddAccountMember> =
  s.enumOf<IdempotentReplayedAddAccountMember>(IdempotentReplayedAddAccountMember);
