import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayedFalse = {
  False: "false",
} as const;
export type IdempotentReplayedFalse =
  | (typeof IdempotentReplayedFalse)[keyof typeof IdempotentReplayedFalse]
  | (string & {});

export const idempotentReplayedFalseSchema: EnumSchema<IdempotentReplayedFalse> =
  s.enumOf<IdempotentReplayedFalse>(IdempotentReplayedFalse);
