import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Webhook scope */
export const ScopeAhaSendApiV2WebhooksApi = {
  Global: "global",
  Scoped: "scoped",
} as const;
export type ScopeAhaSendApiV2WebhooksApi =
  | (typeof ScopeAhaSendApiV2WebhooksApi)[keyof typeof ScopeAhaSendApiV2WebhooksApi]
  | (string & {});

export const scopeAhaSendApiV2WebhooksApiSchema: EnumSchema<ScopeAhaSendApiV2WebhooksApi> =
  s.enumOf<ScopeAhaSendApiV2WebhooksApi>(ScopeAhaSendApiV2WebhooksApi);
