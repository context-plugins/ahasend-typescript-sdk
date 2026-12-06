import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Webhook scope. Omit or send null to keep the current scope. */
export const ScopeUpdateWebhookRequest = {
  Global: "global",
  Scoped: "scoped",
} as const;
export type ScopeUpdateWebhookRequest =
  | (typeof ScopeUpdateWebhookRequest)[keyof typeof ScopeUpdateWebhookRequest]
  | (string & {});

export const scopeUpdateWebhookRequestSchema: EnumSchema<ScopeUpdateWebhookRequest> =
  s.enumOf<ScopeUpdateWebhookRequest>(ScopeUpdateWebhookRequest);
