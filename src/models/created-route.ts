import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatedRoute = {
  /** Object type identifier @default "route" */
  object?: "route";
  /** Unique identifier for the route */
  id: string;
  /** When the route was created */
  createdAt: Date;
  /** When the route was last updated */
  updatedAt: Date;
  /** Route name */
  name: string;
  /** Webhook URL for the route */
  url: string;
  /** Recipient filter; an empty string means no recipient filter */
  recipient: string;
  /** Whether to include attachments in route payload */
  attachments: boolean;
  /** Whether to include headers in route payload */
  headers: boolean;
  /** Whether to group by message ID */
  groupByMessageId: boolean;
  /** Whether to strip reply content */
  stripReplies: boolean;
  /** Whether the route is enabled */
  enabled: boolean;
  /** Number of successful calls */
  successCount: number;
  /** Number of unsuccessful calls */
  errorCount: number;
  /** Number of consecutive failed calls. Reset to zero by the next successful call. */
  errorsSinceLastSuccess: number;
  /** When the route was last called */
  lastRequestAt: Date | null;
  /** Route signing secret. Returned only when the route is created. */
  secret: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createdRouteProperties: s.Shape<CreatedRoute> = {
  object: s.defaulted(s.literal("route"), "route"),
  id: s.string(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  name: s.string(),
  url: s.string(),
  recipient: s.string(),
  attachments: s.boolean(),
  headers: s.boolean(),
  groupByMessageId: s.boolean(),
  stripReplies: s.boolean(),
  enabled: s.boolean(),
  successCount: s.int(),
  errorCount: s.int(),
  errorsSinceLastSuccess: s.int(),
  lastRequestAt: s.nullable(s.dateTime()),
  secret: s.string(),
  _keysMap: {
    createdAt: "created_at",
    updatedAt: "updated_at",
    groupByMessageId: "group_by_message_id",
    stripReplies: "strip_replies",
    successCount: "success_count",
    errorCount: "error_count",
    errorsSinceLastSuccess: "errors_since_last_success",
    lastRequestAt: "last_request_at",
  },
};

export const createdRouteInternalSchema: Schema<CreatedRoute> = s.object<CreatedRoute>(
  createdRouteProperties,
  { additionalProperties: s.json() },
);

export const createdRouteSchema: Schema<CreatedRoute> = s.lazySchema(() =>
  s.object<CreatedRoute>(
    {
      ...createdRouteProperties,
      url: s.string().check(s.url()),
      successCount: s.int().check(s.gte(0)),
      errorCount: s.int().check(s.gte(0)),
      errorsSinceLastSuccess: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
