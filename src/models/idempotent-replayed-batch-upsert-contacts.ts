import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayedBatchUpsertContacts = {
  False: "false",
} as const;
export type IdempotentReplayedBatchUpsertContacts =
  | (typeof IdempotentReplayedBatchUpsertContacts)[keyof typeof IdempotentReplayedBatchUpsertContacts]
  | (string & {});

export const idempotentReplayedBatchUpsertContactsSchema: EnumSchema<IdempotentReplayedBatchUpsertContacts> =
  s.enumOf<IdempotentReplayedBatchUpsertContacts>(IdempotentReplayedBatchUpsertContacts);
