import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scopeAhaSendApiV2WebhooksApiSchema,
  type ScopeAhaSendApiV2WebhooksApi,
} from "./scope-aha-send-api-v2-webhooks-api.js";

export type CreateWebhookRequest = {
  /** Webhook name */
  name: string;
  /** Webhook URL */
  url: string;
  /** Whether the webhook is enabled @default true */
  enabled?: boolean;
  /** Trigger on message reception @default false */
  onReception?: boolean;
  /** Trigger on message delivery @default false */
  onDelivered?: boolean;
  /** Trigger on transient errors @default false */
  onTransientError?: boolean;
  /** Trigger on permanent failures @default false */
  onFailed?: boolean;
  /** Trigger on bounces @default false */
  onBounced?: boolean;
  /** Trigger on suppressions @default false */
  onSuppressed?: boolean;
  /** Trigger on opens @default false */
  onOpened?: boolean;
  /** Trigger on clicks @default false */
  onClicked?: boolean;
  /** Trigger on suppression creation @default false */
  onSuppressionCreated?: boolean;
  /** Trigger on DNS errors @default false */
  onDnsError?: boolean;
  /** Webhook scope */
  scope: ScopeAhaSendApiV2WebhooksApi;
  /**
   * For `scoped`, a non-empty array is required. For `global`, this may be omitted, null, empty, or
   * non-empty; supplied values are accepted but ignored.
   */
  domains?: string[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createWebhookRequestProperties: s.Shape<CreateWebhookRequest> = {
  name: s.string(),
  url: s.string(),
  enabled: s.defaulted(s.boolean(), true),
  onReception: s.defaulted(s.boolean(), false),
  onDelivered: s.defaulted(s.boolean(), false),
  onTransientError: s.defaulted(s.boolean(), false),
  onFailed: s.defaulted(s.boolean(), false),
  onBounced: s.defaulted(s.boolean(), false),
  onSuppressed: s.defaulted(s.boolean(), false),
  onOpened: s.defaulted(s.boolean(), false),
  onClicked: s.defaulted(s.boolean(), false),
  onSuppressionCreated: s.defaulted(s.boolean(), false),
  onDnsError: s.defaulted(s.boolean(), false),
  scope: scopeAhaSendApiV2WebhooksApiSchema,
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

export const createWebhookRequestInternalSchema: Schema<CreateWebhookRequest> =
  s.object<CreateWebhookRequest>(createWebhookRequestProperties, { additionalProperties: s.json() });

export const createWebhookRequestSchema: Schema<CreateWebhookRequest> = s.lazySchema(() =>
  s.object<CreateWebhookRequest>(
    {
      ...createWebhookRequestProperties,
      name: s.string().check(s.maxLength(255)),
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
