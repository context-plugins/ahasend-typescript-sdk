import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  batchListContactResultInternalSchema,
  batchListContactResultSchema,
  type BatchListContactResult,
} from "./batch-list-contact-result.js";

export type BatchAddListContactsResponse = {
  /** @default "list" */
  object?: "list";
  /** Entries whose membership this request created */
  added: number;
  /** Entries reported `already_member` */
  skipped: number;
  /** Entries reported `not_found` or `invalid` */
  failed: number;
  data: BatchListContactResult[];
};

const batchAddListContactsResponseProperties: s.Shape<BatchAddListContactsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  added: s.int(),
  skipped: s.int(),
  failed: s.int(),
  data: s.array(s.lazy(() => batchListContactResultInternalSchema)),
};

export const batchAddListContactsResponseInternalSchema: Schema<BatchAddListContactsResponse> =
  s.object<BatchAddListContactsResponse>(batchAddListContactsResponseProperties);

export const batchAddListContactsResponseSchema: Schema<BatchAddListContactsResponse> = s.lazySchema(() =>
  s.object<BatchAddListContactsResponse>({
    ...batchAddListContactsResponseProperties,
    added: s.int().check(s.gte(0)),
    skipped: s.int().check(s.gte(0)),
    failed: s.int().check(s.gte(0)),
    data: s.array(s.lazy(() => batchListContactResultSchema)),
  }),
);
