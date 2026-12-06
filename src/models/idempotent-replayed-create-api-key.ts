import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayedCreateApiKey = {
  False: "false",
} as const;
export type IdempotentReplayedCreateApiKey =
  | (typeof IdempotentReplayedCreateApiKey)[keyof typeof IdempotentReplayedCreateApiKey]
  | (string & {});

export const idempotentReplayedCreateApiKeySchema: EnumSchema<IdempotentReplayedCreateApiKey> =
  s.enumOf<IdempotentReplayedCreateApiKey>(IdempotentReplayedCreateApiKey);
