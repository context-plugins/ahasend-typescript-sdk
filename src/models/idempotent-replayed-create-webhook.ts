import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayedCreateWebhook = {
  False: "false",
} as const;
export type IdempotentReplayedCreateWebhook =
  | (typeof IdempotentReplayedCreateWebhook)[keyof typeof IdempotentReplayedCreateWebhook]
  | (string & {});

export const idempotentReplayedCreateWebhookSchema: EnumSchema<IdempotentReplayedCreateWebhook> =
  s.enumOf<IdempotentReplayedCreateWebhook>(IdempotentReplayedCreateWebhook);
