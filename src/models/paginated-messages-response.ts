import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messageSummaryInternalSchema,
  messageSummarySchema,
  type MessageSummary,
} from "./message-summary.js";
import { paginationInfoSchema, type PaginationInfo } from "./pagination-info.js";

export type PaginatedMessagesResponse = {
  /** Object type identifier @default "list" */
  object?: "list";
  /** Array of message summaries (content and content_parsed fields omitted for performance) */
  data: MessageSummary[];
  pagination: PaginationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedMessagesResponseProperties: s.Shape<PaginatedMessagesResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => messageSummaryInternalSchema)),
  pagination: paginationInfoSchema,
};

export const paginatedMessagesResponseInternalSchema: Schema<PaginatedMessagesResponse> =
  s.object<PaginatedMessagesResponse>(paginatedMessagesResponseProperties, {
    additionalProperties: s.json(),
  });

export const paginatedMessagesResponseSchema: Schema<PaginatedMessagesResponse> = s.lazySchema(() =>
  s.object<PaginatedMessagesResponse>(
    {
      ...paginatedMessagesResponseProperties,
      data: s.array(s.lazy(() => messageSummarySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
