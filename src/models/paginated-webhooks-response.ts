import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";
import { webhookInternalSchema, webhookSchema, type Webhook } from "./webhook.js";

export type PaginatedWebhooksResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of webhooks */
  data: Webhook[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedWebhooksResponseProperties: s.Shape<PaginatedWebhooksResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => webhookInternalSchema)),
  pagination: paginationInfoSchema,
};

export const paginatedWebhooksResponseInternalSchema: Schema<PaginatedWebhooksResponse> =
  s.object<PaginatedWebhooksResponse>(paginatedWebhooksResponseProperties, {
    additionalProperties: s.json(),
  });

export const paginatedWebhooksResponseSchema: Schema<PaginatedWebhooksResponse> = s.lazySchema(() =>
  s.object<PaginatedWebhooksResponse>(
    {
      ...paginatedWebhooksResponseProperties,
      data: s.array(s.lazy(() => webhookSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
