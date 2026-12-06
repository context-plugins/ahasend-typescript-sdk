import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scopeUpdateWebhookRequestSchema,
  type ScopeUpdateWebhookRequest,
} from "./scope-update-webhook-request.js";

/**
 * Partial update. Omitted and null scalar fields leave their stored values unchanged. Domain
 * transition rules depend on the webhook's existing scope and are described on `domains`.
 */
export type UpdateWebhookRequest = {
  /** Webhook name */
  name?: string | null;
  /** Webhook URL */
  url?: string | null;
  /** Whether the webhook is enabled */
  enabled?: boolean | null;
  /** Trigger on message reception */
  onReception?: boolean | null;
  /** Trigger on message delivery */
  onDelivered?: boolean | null;
  /** Trigger on transient errors */
  onTransientError?: boolean | null;
  /** Trigger on permanent failures */
  onFailed?: boolean | null;
  /** Trigger on bounces */
  onBounced?: boolean | null;
  /** Trigger on suppressions */
  onSuppressed?: boolean | null;
  /** Trigger on opens */
  onOpened?: boolean | null;
  /** Trigger on clicks */
  onClicked?: boolean | null;
  /** Trigger on suppression creation */
  onSuppressionCreated?: boolean | null;
  /** Trigger on DNS errors */
  onDnsError?: boolean | null;
  /** Webhook scope. Omit or send null to keep the current scope. */
  scope?: ScopeUpdateWebhookRequest | null;
  /**
   * Omit or send null to leave domain associations unchanged. An array replaces associations when
   * the resulting scope is `scoped`; `[]` explicitly clears them. Changing a global webhook to
   * `scoped` requires a non-empty array in the same request and otherwise returns HTTP 400.
   * Changing to `global` clears all associations; supplied domains are ignored when the resulting
   * scope is global.
   */
  domains?: string[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateWebhookRequestProperties: s.Shape<UpdateWebhookRequest> = {
  name: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  enabled: s.optionalNullable(s.boolean()),
  onReception: s.optionalNullable(s.boolean()),
  onDelivered: s.optionalNullable(s.boolean()),
  onTransientError: s.optionalNullable(s.boolean()),
  onFailed: s.optionalNullable(s.boolean()),
  onBounced: s.optionalNullable(s.boolean()),
  onSuppressed: s.optionalNullable(s.boolean()),
  onOpened: s.optionalNullable(s.boolean()),
  onClicked: s.optionalNullable(s.boolean()),
  onSuppressionCreated: s.optionalNullable(s.boolean()),
  onDnsError: s.optionalNullable(s.boolean()),
  scope: s.optionalNullable(s.lazy(() => scopeUpdateWebhookRequestSchema)),
  domains: s.optionalNullable(s.array(s.string())),
  _keysMap: {
    onReception: "on_reception",
    onDelivered: "on_delivered",
    onTransientError: "on_transient_error",
    onFailed: "on_failed",
    onBounced: "on_bounced",
    onSuppressed: "on_suppressed",
    onOpened: "on_opened",
    onClicked: "on_clicked",
    onSuppressionCreated: "on_suppression_created",
    onDnsError: "on_dns_error",
  },
};

export const updateWebhookRequestInternalSchema: Schema<UpdateWebhookRequest> =
  s.object<UpdateWebhookRequest>(updateWebhookRequestProperties, { additionalProperties: s.json() });

export const updateWebhookRequestSchema: Schema<UpdateWebhookRequest> = s.lazySchema(() =>
  s.object<UpdateWebhookRequest>(
    {
      ...updateWebhookRequestProperties,
      name: s.optionalNullable(s.string().check(s.maxLength(255))),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
