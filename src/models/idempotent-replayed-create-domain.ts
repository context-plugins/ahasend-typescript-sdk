import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayedCreateDomain = {
  True: "true",
  False: "false",
} as const;
export type IdempotentReplayedCreateDomain =
  | (typeof IdempotentReplayedCreateDomain)[keyof typeof IdempotentReplayedCreateDomain]
  | (string & {});

export const idempotentReplayedCreateDomainSchema: EnumSchema<IdempotentReplayedCreateDomain> =
  s.enumOf<IdempotentReplayedCreateDomain>(IdempotentReplayedCreateDomain);
