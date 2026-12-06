import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayedCreateContact = {
  True: "true",
  False: "false",
} as const;
export type IdempotentReplayedCreateContact =
  | (typeof IdempotentReplayedCreateContact)[keyof typeof IdempotentReplayedCreateContact]
  | (string & {});

export const idempotentReplayedCreateContactSchema: EnumSchema<IdempotentReplayedCreateContact> =
  s.enumOf<IdempotentReplayedCreateContact>(IdempotentReplayedCreateContact);
