import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayedCreateSmtpCredential = {
  False: "false",
} as const;
export type IdempotentReplayedCreateSmtpCredential =
  | (typeof IdempotentReplayedCreateSmtpCredential)[keyof typeof IdempotentReplayedCreateSmtpCredential]
  | (string & {});

export const idempotentReplayedCreateSmtpCredentialSchema: EnumSchema<IdempotentReplayedCreateSmtpCredential> =
  s.enumOf<IdempotentReplayedCreateSmtpCredential>(IdempotentReplayedCreateSmtpCredential);
