import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdempotentReplayedCreateRoute = {
  False: "false",
} as const;
export type IdempotentReplayedCreateRoute =
  | (typeof IdempotentReplayedCreateRoute)[keyof typeof IdempotentReplayedCreateRoute]
  | (string & {});

export const idempotentReplayedCreateRouteSchema: EnumSchema<IdempotentReplayedCreateRoute> =
  s.enumOf<IdempotentReplayedCreateRoute>(IdempotentReplayedCreateRoute);
