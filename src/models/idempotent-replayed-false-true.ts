import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayedFalseTrue = {
  True: "true",
  False: "false",
} as const;
export type IdempotentReplayedFalseTrue =
  | (typeof IdempotentReplayedFalseTrue)[keyof typeof IdempotentReplayedFalseTrue]
  | (string & {});

export const idempotentReplayedFalseTrueSchema: EnumSchema<IdempotentReplayedFalseTrue> =
  s.enumOf<IdempotentReplayedFalseTrue>(IdempotentReplayedFalseTrue);
