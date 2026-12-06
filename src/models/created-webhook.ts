import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scopeAhaSendApiV2WebhooksApiSchema,
  type ScopeAhaSendApiV2WebhooksApi,
} from "./scope-aha-send-api-v2-webhooks-api.js";

export type CreatedWebhook = {
  /** Object type identifier @default "webhook" */
  object?: "webhook";
  /** Unique identifier for the webhook */
  id: string;
  /** When the webhook was created */
  createdAt: Date;
  /** When the webhook was last updated */
  updatedAt: Date;
  /** Webhook name */
  name: string;
  /** Webhook URL */
  url: string;
  /** Whether the webhook is enabled */
  enabled: boolean;
  /** Trigger on message reception */
  onReception: boolean;
  /** Trigger on message delivery */
  onDelivered: boolean;
  /** Trigger on transient errors */
  onTransientError: boolean;
  /** Trigger on permanent failures */
  onFailed: boolean;
  /** Trigger on bounces */
  onBounced: boolean;
  /** Trigger on suppressions */
  onSuppressed: boolean;
  /** Trigger on opens */
  onOpened: boolean;
  /** Trigger on clicks */
  onClicked: boolean;
  /** Trigger on suppression creation */
  onSuppressionCreated: boolean;
  /** Trigger on DNS errors */
  onDnsError: boolean;
  /** Webhook scope */
  scope: ScopeAhaSendApiV2WebhooksApi;
  /** Domains this webhook applies to. Always present; global webhooks return an empty array. */
  domains: string[];
  /** Number of successful calls */
  successCount: number;
  /** Number of unsuccessful calls */
  errorCount: number;
  /** Number of consecutive failed calls. Reset to zero by the next successful call. */
  errorsSinceLastSuccess: number;
  /** When the webhook was last called */
  lastRequestAt: Date | null;
  /** Webhook signing secret. Returned only when the webhook is created. */
  secret: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createdWebhookProperties: s.Shape<CreatedWebhook> = {
  object: s.defaulted(s.literal("webhook"), "webhook"),
  id: s.string(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  name: s.string(),
  url: s.string(),
  enabled: s.boolean(),
  onReception: s.boolean(),
  onDelivered: s.boolean(),
  onTransientError: s.boolean(),
  onFailed: s.boolean(),
  onBounced: s.boolean(),
  onSuppressed: s.boolean(),
  onOpened: s.boolean(),
  onClicked: s.boolean(),
  onSuppressionCreated: s.boolean(),
  onDnsError: s.boolean(),
  scope: scopeAhaSendApiV2WebhooksApiSchema,
  domains: s.array(s.string()),
  successCount: s.int(),
  errorCount: s.int(),
  errorsSinceLastSuccess: s.int(),
  lastRequestAt: s.nullable(s.dateTime()),
  secret: s.string(),
  _keysMap: {
    createdAt: "created_at",
    updatedAt: "updated_at",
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
    successCount: "success_count",
    errorCount: "error_count",
    errorsSinceLastSuccess: "errors_since_last_success",
    lastRequestAt: "last_request_at",
  },
};

export const createdWebhookInternalSchema: Schema<CreatedWebhook> = s.object<CreatedWebhook>(
  createdWebhookProperties,
  { additionalProperties: s.json() },
);

export const createdWebhookSchema: Schema<CreatedWebhook> = s.lazySchema(() =>
  s.object<CreatedWebhook>(
    {
      ...createdWebhookProperties,
      url: s.string().check(s.url()),
      successCount: s.int().check(s.gte(0)),
      errorCount: s.int().check(s.gte(0)),
      errorsSinceLastSuccess: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
