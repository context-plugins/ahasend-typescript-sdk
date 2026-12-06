import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayed = {
  True: "true",
} as const;
export type IdempotentReplayed = (typeof IdempotentReplayed)[keyof typeof IdempotentReplayed] | (string & {});

export const idempotentReplayedSchema: EnumSchema<IdempotentReplayed> =
  s.enumOf<IdempotentReplayed>(IdempotentReplayed);
