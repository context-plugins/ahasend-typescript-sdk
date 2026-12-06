import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ContactPagination = {
  /** Whether another page exists in the requested direction */
  hasMore: boolean;
  /** Pass as `after` to fetch the next page */
  nextCursor: string | null;
  /** Pass as `before` to fetch the previous page */
  previousCursor: string | null;
};

export const contactPaginationSchema: Schema<ContactPagination> = s.object<ContactPagination>({
  hasMore: s.boolean(),
  nextCursor: s.nullable(s.string()),
  previousCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
    previousCursor: "previous_cursor",
  },
});
