import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayedCreateSuppression = {
  True: "true",
  False: "false",
} as const;
export type IdempotentReplayedCreateSuppression =
  | (typeof IdempotentReplayedCreateSuppression)[keyof typeof IdempotentReplayedCreateSuppression]
  | (string & {});

export const idempotentReplayedCreateSuppressionSchema: EnumSchema<IdempotentReplayedCreateSuppression> =
  s.enumOf<IdempotentReplayedCreateSuppression>(IdempotentReplayedCreateSuppression);
