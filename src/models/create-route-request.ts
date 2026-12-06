import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRouteRequest = {
  /** Route name */
  name: string;
  /** Webhook URL for the route */
  url: string;
  /** Recipient filter */
  recipient: string;
  /** Whether to include attachments in webhooks @default false */
  attachments?: boolean;
  /** Whether to include headers in webhooks @default false */
  headers?: boolean;
  /** Whether to group by message ID @default false */
  groupByMessageId?: boolean;
  /** Whether to strip reply content @default false */
  stripReplies?: boolean;
  /** Whether the route is enabled @default true */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createRouteRequestProperties: s.Shape<CreateRouteRequest> = {
  name: s.string(),
  url: s.string(),
  recipient: s.string(),
  attachments: s.defaulted(s.boolean(), false),
  headers: s.defaulted(s.boolean(), false),
  groupByMessageId: s.defaulted(s.boolean(), false),
  stripReplies: s.defaulted(s.boolean(), false),
  enabled: s.defaulted(s.boolean(), true),
  _keysMap: {
    groupByMessageId: "group_by_message_id",
    stripReplies: "strip_replies",
  },
};

export const createRouteRequestInternalSchema: Schema<CreateRouteRequest> = s.object<CreateRouteRequest>(
  createRouteRequestProperties,
  { additionalProperties: s.json() },
);

export const createRouteRequestSchema: Schema<CreateRouteRequest> = s.lazySchema(() =>
  s.object<CreateRouteRequest>(
    {
      ...createRouteRequestProperties,
      name: s.string().check(s.maxLength(255)),
      url: s.string().check(s.url()),
      recipient: s.string().check(s.maxLength(255)),
    },
    { additionalProperties: s.json() },
  ),
);
