import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateRouteRequest = {
  /** Route name */
  name?: string | null;
  /** Webhook URL for the route */
  url?: string | null;
  /** Recipient filter */
  recipient?: string | null;
  /** Whether to include attachments in webhooks */
  attachments?: boolean | null;
  /** Whether to include headers in webhooks */
  headers?: boolean | null;
  /** Whether to group by message ID */
  groupByMessageId?: boolean | null;
  /** Whether to strip reply content */
  stripReplies?: boolean | null;
  /** Whether the route is enabled */
  enabled?: boolean | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateRouteRequestProperties: s.Shape<UpdateRouteRequest> = {
  name: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  recipient: s.optionalNullable(s.string()),
  attachments: s.optionalNullable(s.boolean()),
  headers: s.optionalNullable(s.boolean()),
  groupByMessageId: s.optionalNullable(s.boolean()),
  stripReplies: s.optionalNullable(s.boolean()),
  enabled: s.optionalNullable(s.boolean()),
  _keysMap: {
    groupByMessageId: "group_by_message_id",
    stripReplies: "strip_replies",
  },
};

export const updateRouteRequestInternalSchema: Schema<UpdateRouteRequest> = s.object<UpdateRouteRequest>(
  updateRouteRequestProperties,
  { additionalProperties: s.json() },
);

export const updateRouteRequestSchema: Schema<UpdateRouteRequest> = s.lazySchema(() =>
  s.object<UpdateRouteRequest>(
    {
      ...updateRouteRequestProperties,
      name: s.optionalNullable(s.string().check(s.maxLength(255))),
      url: s.optionalNullable(s.string().check(s.url())),
      recipient: s.optionalNullable(s.string().check(s.maxLength(255))),
    },
    { additionalProperties: s.json() },
  ),
);
