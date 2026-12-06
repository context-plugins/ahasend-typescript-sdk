import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaginationInfo = {
  /** Whether more items exist after the last item of this page */
  hasMore: boolean;
  /** Pass as `after` to fetch the next page */
  nextCursor?: string;
  /**
   * Pass as `before` to fetch the previous page; absent on a `before` page when the start of the
   * list has been reached
   */
  previousCursor?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationInfoSchema: Schema<PaginationInfo> = s.object<PaginationInfo>(
  {
    hasMore: s.boolean(),
    nextCursor: s.optional(s.string()),
    previousCursor: s.optional(s.string()),
    _keysMap: {
      hasMore: "has_more",
      nextCursor: "next_cursor",
      previousCursor: "previous_cursor",
    },
  },
  { additionalProperties: s.json() },
);
